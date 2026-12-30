// Only handle navigations to the mobile portal. Never cache user or auth data.
const portal = new URL('mobile.html',self.location.href);
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.mode!=='navigate'||r.method!=='GET'||u.origin!==portal.origin||u.pathname!==portal.pathname)return;
 event.respondWith(fetch(r).catch(()=>new Response(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | Teddy Tech</title><body style="background:#0a2042;color:white;font:18px system-ui;padding:10%"><strong style="color:#ffb143">Teddy-Tech-Tutorials</strong><h1>You're offline</h1><p>Reconnect to sign in and open your courses.</p><a style="color:white" href="./mobile.html">Try again</a></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
