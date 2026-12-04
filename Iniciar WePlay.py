"""Abre o WePlay em tela cheia no Windows e serve os jogos localmente."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import os
import shutil
import subprocess
import webbrowser

BASE = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORTA = 8765
FLAG_TELA_CHEIA = "?weplayTelaCheia=1"

BROWSERS = (
    ("edge", "msedge.exe", "Microsoft/Edge/Application"),
    ("chrome", "chrome.exe", "Google/Chrome/Application"),
)

def candidatos_windows():
    """Busca Edge/Chrome nos caminhos usuais, PATH e registro do Windows."""
    roots = [os.environ.get(k) for k in ("ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA")]
    for nome, exe, subpasta in BROWSERS:
        encontrado = shutil.which(exe)
        if encontrado:
            yield nome, Path(encontrado)
        for pasta in roots:
            if pasta:
                yield nome, Path(pasta) / subpasta / exe
        try:
            import winreg
            chave = rf"SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\{exe}"
            for raiz in (winreg.HKEY_CURRENT_USER, winreg.HKEY_LOCAL_MACHINE):
                try:
                    with winreg.OpenKey(raiz, chave) as registro:
                        valor = winreg.QueryValue(registro, "")
                    if valor:
                        yield nome, Path(os.path.expandvars(valor.strip('"')))
                except OSError:
                    continue
        except ImportError:
            pass

def abrir_navegador(url, windows=None):
    if windows is None:
        windows = os.name == "nt"
    if windows:
        local = Path(os.environ.get("LOCALAPPDATA") or Path.home())
        for nome, exe in candidatos_windows():
            if exe.is_file():
                perfil = local / "WePlay" / "Navegador" / nome
                try:
                    subprocess.Popen([
                        str(exe), f"--user-data-dir={perfil}", "--start-fullscreen",
                        "--new-window", "--no-first-run", "--no-default-browser-check",
                        url + FLAG_TELA_CHEIA,
                    ])
                    print("WePlay iniciado em tela cheia. F11 alterna a tela cheia do navegador.", flush=True)
                    return True
                except OSError:
                    continue
        print("Edge/Chrome nao encontrados. O navegador padrao sera aberto; F11 ativa a tela cheia.", flush=True)
    webbrowser.open(url)
    return False

class HTMLComPonte:
    """Encaminha o arquivo original após o cabeçalho modificado, sem ler tudo."""
    def __init__(self, prefixo, arquivo):
        self.prefixo = prefixo
        self.arquivo = arquivo

    def read(self, tamanho=-1):
        if tamanho < 0:
            inicio, self.prefixo = self.prefixo, b""
            return inicio + self.arquivo.read()
        inicio, self.prefixo = self.prefixo[:tamanho], self.prefixo[tamanho:]
        return inicio + self.arquivo.read(tamanho - len(inicio))

    def close(self):
        self.arquivo.close()

class PontoDaPonte(HTMLParser):
    def __init__(self, texto):
        super().__init__(convert_charrefs=False)
        self.inicios = [0] + [i + 1 for i, char in enumerate(texto) if char == "\n"]
        self.inicio = 0
        self.fim = None
        self.feed(texto)
    def posicao(self):
        linha, coluna = self.getpos()
        return self.inicios[linha - 1] + coluna
    def handle_decl(self, decl):
        if decl.lower().startswith("doctype") and not self.inicio:
            self.inicio = self.posicao() + len(decl) + 3
    def handle_starttag(self, tag, attrs):
        if tag in {"head", "meta"} and self.fim is None:
            atributos = dict(attrs)
            if tag == "head" or "charset" in atributos or (atributos.get("http-equiv") or "").lower() in {"content-type", "content-security-policy"}:
                self.inicio = self.posicao() + len(self.get_starttag_text())
        elif tag == "body" and self.fim is None:
            self.fim = self.posicao()
    def handle_endtag(self, tag):
        if tag == "head" and self.fim is None:
            self.fim = self.posicao()

class ServidorWePlay(SimpleHTTPRequestHandler):
    PONTE = b'<script src="/visual-weplay/voltar-fliperama.js"></script>'

    def send_head(self):
        # A ponte é injetada somente no HTML local dentro de jogos/.
        # Arquivos de jogo e assets não são regravados.
        caminho = Path(self.translate_path(self.path))
        if caminho.is_dir() and urlsplit(self.path).path.endswith("/"):
            for nome in ("index.html", "index.htm"):
                if (caminho / nome).is_file():
                    caminho = caminho / nome
                    break
        try:
            relative = caminho.resolve().relative_to((BASE / "jogos").resolve())
        except (ValueError, OSError):
            return super().send_head()
        if len(relative.parts) < 2 or caminho.suffix.lower() not in {".html", ".htm"} or not caminho.is_file():
            return super().send_head()
        try:
            arquivo = caminho.open("rb")
        except OSError:
            return super().send_head()
        try:
            tamanho = os.fstat(arquivo.fileno()).st_size
            prefixo = arquivo.read(65536)
            if b"visual-weplay/voltar-fliperama.js" not in prefixo:
                ponto = PontoDaPonte(prefixo.decode("latin-1"))
                pos = ponto.fim if ponto.fim is not None else ponto.inicio
                if not pos and prefixo.startswith(b"\xef\xbb\xbf"):
                    pos = 3
                prefixo = prefixo[:pos] + self.PONTE + prefixo[pos:]
                tamanho += len(self.PONTE)
            self.send_response(200)
            self.send_header("Content-Type", "text/html")
            self.send_header("Content-Length", str(tamanho))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            return HTMLComPonte(prefixo, arquivo)
        except BaseException:
            arquivo.close()
            raise

def iniciar():
    handler = partial(ServidorWePlay, directory=str(BASE))
    try:
        server = ThreadingHTTPServer((HOST, PORTA), handler)
    except OSError:
        # Não abre uma página da porta ocupada: usa a nossa própria instância.
        server = ThreadingHTTPServer((HOST, 0), handler)
        print("Porta padrao ocupada; nesta sessao os saves podem usar outro endereco.", flush=True)
    with server:
        url = f"http://{HOST}:{server.server_port}/index.html"
        print(f"WePlay aberto em {url}\nDeixe esta janela aberta enquanto joga. Ctrl+C para encerrar.", flush=True)
        abrir_navegador(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

if __name__ == "__main__":
    iniciar()
