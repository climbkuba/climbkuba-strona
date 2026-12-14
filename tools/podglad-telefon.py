# Podgląd zbudowanej strony (dist) dla telefonu w tej samej sieci Wi-Fi.
# Wysyła nagłówki "nie zapamiętuj", żeby Safari zawsze pobierał najnowszą wersję.
import http.server, functools, sys
port = int(sys.argv[1]) if len(sys.argv) > 1 else 4402
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0')
        super().end_headers()
http.server.ThreadingHTTPServer(('0.0.0.0', port), functools.partial(H, directory='dist')).serve_forever()
