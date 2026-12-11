# ShopSignal deploy — Oracle path-mount

Status: **LIVE + verified logged-out 11 Dec 2026 ~18:50 IST** (recovery lane,
after egress returned): https://oracle-redroid.tailad100f.ts.net:10000/rack/
200, /rack/health ok, style.css/app.js/api/catalog 200, DoubleCheck root `/`
untouched (4173). Server: `~/shopsignal` on Oracle, `PORT=4180 nohup node
server.js` (log ~/shopsignal.log) — NOT systemd, will not survive Oracle
reboot; restart with the commands below.
Path-mount command that actually worked (plain `tailscale serve` needs sudo
and DROPS Funnel on the port — always finish with the funnel form):
`sudo tailscale funnel --bg --https=10000 --set-path=/rack http://127.0.0.1:4180`

```bash
cd ~/workspace/hackathons/rack-it-up
tar czf /tmp/shopsignal.tgz -C project server.js package.json public README.md PROBLEM.md
scp -F ~/workspace/muse-prime/oracle-ssh-config /tmp/shopsignal.tgz oracle-box:/tmp/
ssh -F ~/workspace/muse-prime/oracle-ssh-config oracle-box '
  mkdir -p ~/shopsignal && tar xzf /tmp/shopsignal.tgz -C ~/shopsignal &&
  cd ~/shopsignal && (pkill -f "node server.js" || true) &&
  PORT=4180 nohup node server.js > ~/shopsignal.log 2>&1 & sleep 1 &&
  curl -s localhost:4180/health && echo &&
  tailscale serve --https=10000 --set-path=/rack http://127.0.0.1:4180 &&
  tailscale serve status'
# Verify logged-out (must be 200, DoubleCheck root untouched):
curl -s -o /dev/null -w '%{http_code}\n' https://oracle-redroid.tailad100f.ts.net:10000/rack/
curl -s https://oracle-redroid.tailad100f.ts.net:10000/rack/health
curl -s -o /dev/null -w 'doublecheck root %{http_code}\n' https://oracle-redroid.tailad100f.ts.net:10000/
```
Rules: never expose urfilter admin (443), never disturb DoubleCheck root,
urfilter 8443, Beast, or Redroid. Remove after event:
`tailscale serve --https=10000 --set-path=/rack off`
Fallbacks if Oracle route stays down: Render dashboard via signed-in browser
(needs public repo), boxes.dev opencode-box (public URL unverified).
Public GitHub repo flip = Aflah's explicit go only.
