(function () {
    const CARDS = [
        {
            id: 'listening_time',
            label: '⏱️ Hörzeit · 307.149 Min',
            kicker: 'GAMINGPIGS 2026 WRAPPED',
            hero: '307.149',
            unit: 'MINUTEN GEHÖRT',
            sub: '5.119 Std. · ≈ 213 Tage · 4.392 Songs · 43 Playlists',
            badge: '🌍 TOP 0.01% WELTWEIT · 99,99% OUTPERFORMT',
            cover: 'https://i.scdn.co/image/ab67ba690000db9eddc420ad14560e59c4216904'
        },
        {
            id: 'artist_vdsis',
            label: '👑 #1 Artist · VDSIS',
            kicker: 'GAMINGPIGS #1 TOP ARTIST',
            hero: 'VDSIS',
            unit: '38.821 MINUTEN · TOP 0.001%',
            sub: 'Global Fan #4 von 171.727 monatlichen Hörern · Power 940/1000',
            badge: '💎 171.723 HÖRER OUTPERFORMT · #1: DER JUNGE MIT DEM A',
            cover: 'https://i.scdn.co/image/ab6761610000e5eb0dc3f28c9e6bae3c47ae34fd'
        },
        {
            id: 'artist_luca',
            label: '🔥 #2 Artist · Luca Casella',
            kicker: 'GAMINGPIGS #2 TOP ARTIST',
            hero: 'Luca Casella',
            unit: '5.290 PLAYS · TOP 0.05%',
            sub: 'Global Fan #5 von 1.865 monatlichen Hörern · Power 880/1000',
            badge: '🔥 1.860 HÖRER OUTPERFORMT · #1: SAFER WITH YOU',
            cover: 'https://i.scdn.co/image/ab67616d000011eb8af469d7da4b658166d2cd3a'
        },
        {
            id: 'artist_mm',
            label: '⚡ #3 Artist · Marcus & Martinus',
            kicker: 'GAMINGPIGS #3 TOP ARTIST',
            hero: 'Marcus & Martinus',
            unit: 'TOP 0.005% · POWER 970/1000',
            sub: 'Global Fan #210 von 1.245.202 monatlichen Hörern',
            badge: '⚡ 1.244.992 HÖRER OUTPERFORMT · #1: UNFORGETTABLE',
            cover: 'https://i.scdn.co/image/ab67616d000011ebdbabdda2756a52cdbc6077a5'
        },
        {
            id: 'artist_oscar',
            label: '🌟 #4 Artist · Oscar Stembridge',
            kicker: 'GAMINGPIGS #4 TOP ARTIST',
            hero: 'Oscar Stembridge',
            unit: '284 TAGE · TOP 0.005%',
            sub: 'Global Fan #9 von 22.023 monatlichen Hörern · Power 940/1000',
            badge: '🌟 22.014 HÖRER OUTPERFORMT · #1: HOLD ON ME',
            cover: 'https://i.scdn.co/image/ab67616d000011eb1d58c2c89f46babcff9b62ca'
        },
        {
            id: 'artist_gus',
            label: '🏆 #5 Artist · Gus Jeffers (#1 Global!)',
            kicker: 'GAMINGPIGS #5 TOP ARTIST',
            hero: 'Gus Jeffers',
            unit: '👑 GLOBAL FAN #1 WELTWEIT',
            sub: 'Platz #1 von 1.791 monatlichen Hörern · 281 Tage · Power 961/1000',
            badge: '👑 100% ALLER HÖRER OUTPERFORMT · #1: OVERRATED',
            cover: 'https://i.scdn.co/image/ab67616d000011ebb72e58f20b57123853b8e8e8'
        },
        {
            id: 'top_song',
            label: '🎵 #1 Song · Safer With You',
            kicker: 'GAMINGPIGS TOP SONG 2026',
            hero: 'Safer With You',
            unit: 'LUCA CASELLA · 2.997 PLAYS',
            sub: '#2 Du Fehlst Mir (2.304) · #3 Sky High (2.286) · #4 Light Me Up',
            badge: '🎯 2.997 TOTAL PLAYS · 4.392 SONGS INSGESAMT',
            cover: 'https://i.scdn.co/image/ab67616d000011eb8af469d7da4b658166d2cd3a'
        },
        {
            id: 'playlists',
            label: '📋 Top 5 Playlists (43 Gesamt)',
            kicker: 'GAMINGPIGS TOP PLAYLISTS 2026',
            hero: '43 Playlists',
            unit: '1. SCHLAFMUSIK · 2. TOP FAVORITEN',
            sub: '3. Luca Casella (5.290×) · 4. Oscar Stembridge · 5. Sunni Holden',
            badge: '🎧 PEAK-WOCHE 20. JULI: 1.573 TRACKS GEHÖRT',
            cover: 'https://i.scdn.co/image/ab67616d000011eb540ddfdc92a462ca69c73963'
        },
        {
            id: 'place_age',
            label: '🚿 Listening Place & Age 26',
            kicker: 'GAMINGPIGS SOUND DNA 2026',
            hero: 'Alter 26',
            unit: 'LUXUS-DUSCHE MIT GUTER AKUSTIK',
            sub: 'Audio Twin: Dietikon, Schweiz · Top Genre: Electropop (342 Genres)',
            badge: '🔊 OVERRATED · LIGHT ME UP · 32 ALBEN GEHÖRT',
            cover: 'https://i.scdn.co/image/ab67616d000011eb65e23b77f2ac1f3bcb346cd7'
        },
        {
            id: 'sound_status',
            label: '💜 Sound Status · 89%',
            kicker: 'GAMINGPIGS SOUND STATUS 2026',
            hero: 'Open Relationship',
            unit: '89% REPEAT-LISTENS',
            sub: 'Warum nur ein Sound, wenn Gamingpig 342 Genres feiert?',
            badge: '💚 SPOTIFY WRAPPED 2026 · GAMINGPIG',
            cover: 'https://i.scdn.co/image/ab67616d000011ebde633574e00b283f41ca84be'
        }
    ];

    const THEMES = [
        { id: 'thermal', name: 'Thermal Rainbow', bg1: '#14121c', bg2: '#09090d', accent: '#f26b7a', accent2: '#38bdf8', ring: ['#a855f7', '#38bdf8', '#84cc16', '#fb923c', '#f43f5e'] },
        { id: 'foil', name: '3D Foil Gold', bg1: '#1e1b4b', bg2: '#0c0a1d', accent: '#fde047', accent2: '#a5b4fc', ring: ['#fde047', '#a5d8ff', '#818cf8', '#f472b6', '#34d399'] },
        { id: 'lime', name: 'Acid Lime', bg1: '#131810', bg2: '#070a06', accent: '#c4e854', accent2: '#34d399', ring: ['#c4e854', '#22d3ee', '#a855f7', '#fb923c', '#c4e854'] },
        { id: 'cobalt', name: 'Midnight Cobalt', bg1: '#0f172a', bg2: '#020617', accent: '#38bdf8', accent2: '#c084fc', ring: ['#38bdf8', '#6366f1', '#c084fc', '#f43f5e', '#38bdf8'] },
        { id: 'obsidian', name: 'Obsidian Emerald', bg1: '#071a14', bg2: '#030806', accent: '#34d399', accent2: '#a7f3d0', ring: ['#1db954', '#38bdf8', '#a7f3d0', '#c084fc', '#1db954'] }
    ];

    let curCardIdx = 0;
    let curThemeIdx = 0;
    let variantSeed = 0;
    const imgCache = {};

    function loadImg(url, cb) {
        if (!url) return cb(null);
        if (imgCache[url]) return cb(imgCache[url]);
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.onload = () => { imgCache[url] = im; cb(im); };
        im.onerror = () => cb(null);
        im.src = url;
    }

    function wrapText(ctx, text, x, y, maxW, lineH) {
        const words = String(text || '').split(' ');
        let line = '', curY = y;
        for (let i = 0; i < words.length; i++) {
            const test = line ? line + ' ' + words[i] : words[i];
            if (ctx.measureText(test).width > maxW && line) {
                ctx.fillText(line, x, curY);
                line = words[i];
                curY += lineH;
            } else {
                line = test;
            }
        }
        if (line) ctx.fillText(line, x, curY);
        return curY;
    }

    function renderStudioCard() {
        const cvs = document.getElementById('wsc-canvas');
        if (!cvs) return;
        const ctx = cvs.getContext('2d');
        const W = cvs.width, H = cvs.height;
        const card = CARDS[curCardIdx];
        const th = THEMES[curThemeIdx];

        const drawAll = (coverImg) => {
            const g = ctx.createLinearGradient(0, 0, W, H);
            g.addColorStop(0, th.bg1);
            g.addColorStop(1, th.bg2);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, W, H);

            // Organic Thermal Swirl Top-Right & Bottom-Left (shifted by variantSeed)
            const shift = (variantSeed % 5) * 28;
            ctx.save();
            ctx.globalAlpha = 0.72;
            th.ring.forEach((col, idx) => {
                ctx.beginPath();
                ctx.ellipse(W - 110 - shift, 110 + shift, 310 - idx * 42, 220 - idx * 30, -0.35 + idx * 0.08, 0, Math.PI * 2);
                ctx.strokeStyle = col;
                ctx.lineWidth = 24;
                ctx.stroke();

                ctx.beginPath();
                ctx.ellipse(120 + shift, H - 110 - shift, 280 - idx * 38, 190 - idx * 26, 0.3, 0, Math.PI * 2);
                ctx.strokeStyle = col;
                ctx.lineWidth = 20;
                ctx.stroke();
            });
            ctx.restore();

            // Dark readability scrim
            const scrim = ctx.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 760);
            scrim.addColorStop(0, 'rgba(10,10,16,0.55)');
            scrim.addColorStop(1, 'rgba(5,5,9,0.88)');
            ctx.fillStyle = scrim;
            ctx.fillRect(0, 0, W, H);

            // Top Brand & Year
            ctx.textAlign = 'center';
            ctx.fillStyle = th.accent;
            ctx.font = '800 26px "JetBrains Mono", monospace';
            ctx.fillText(card.kicker, W / 2, 112);

            // Cover Art
            const covSize = 360;
            const covY = 178;
            ctx.save();
            ctx.shadowColor = 'rgba(0,0,0,0.75)';
            ctx.shadowBlur = 46;
            if (coverImg) {
                if (card.id.startsWith('artist_')) {
                    ctx.beginPath();
                    ctx.arc(W / 2, covY + covSize / 2, covSize / 2, 0, Math.PI * 2);
                    ctx.clip();
                }
                ctx.drawImage(coverImg, (W - covSize) / 2, covY, covSize, covSize);
            } else {
                ctx.fillStyle = 'rgba(255,255,255,0.08)';
                ctx.fillRect((W - covSize) / 2, covY, covSize, covSize);
            }
            ctx.restore();

            if (card.id.startsWith('artist_')) {
                ctx.beginPath();
                ctx.arc(W / 2, covY + covSize / 2, covSize / 2 + 4, 0, Math.PI * 2);
                ctx.strokeStyle = th.accent;
                ctx.lineWidth = 6;
                ctx.stroke();
            }

            // Hero Title
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 76px "Plus Jakarta Sans", system-ui, sans-serif';
            const heroY = wrapText(ctx, card.hero, W / 2, 668, W - 120, 86);

            // Unit / Subline
            ctx.fillStyle = th.accent;
            ctx.font = '800 32px "Plus Jakarta Sans", system-ui, sans-serif';
            const unitY = wrapText(ctx, card.unit, W / 2, heroY + 64, W - 130, 42);

            ctx.fillStyle = '#cbd5e1';
            ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
            wrapText(ctx, card.sub, W / 2, unitY + 58, W - 140, 38);

            // Bottom Badge Pill
            ctx.fillStyle = 'rgba(255,255,255,0.10)';
            ctx.strokeStyle = th.accent2;
            ctx.lineWidth = 2.5;
            const bx = 90, by = H - 228, bw = W - 180, bh = 74, br = 37;
            ctx.beginPath();
            ctx.moveTo(bx + br, by);
            ctx.arcTo(bx + bw, by, bx + bw, by + bh, br);
            ctx.arcTo(bx + bw, by + bh, bx, by + bh, br);
            ctx.arcTo(bx, by + bh, bx, by, br);
            ctx.arcTo(bx, by, bx + bw, by, br);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            ctx.font = '800 23px "JetBrains Mono", monospace';
            ctx.fillText(card.badge, W / 2, by + 46);

            // Footer
            ctx.fillStyle = '#1db954';
            ctx.font = '900 26px "JetBrains Mono", monospace';
            ctx.textAlign = 'left';
            ctx.fillText('GAMINGPIG · WRAPPED 2026', 90, H - 72);
            ctx.fillStyle = th.accent;
            ctx.textAlign = 'right';
            ctx.fillText('SPOTIFY.COM/WRAPPED', W - 90, H - 72);
        };

        drawAll(null);
        loadImg(card.cover, (im) => { if (im) drawAll(im); });
    }

    function ensureStudioModal() {
        let ov = document.getElementById('wrapped-studio-overlay');
        if (ov) return ov;
        ov = document.createElement('div');
        ov.id = 'wrapped-studio-overlay';
        ov.style.cssText = 'position:fixed;inset:0;z-index:100020;background:rgba(5,7,14,0.92);backdrop-filter:blur(14px);display:none;align-items:center;justify-content:center;padding:14px;';
        ov.innerHTML = `
            <div style="width:min(460px,100%);max-height:94dvh;overflow-y:auto;background:#0f172a;border:1px solid rgba(255,255,255,0.16);border-radius:26px;padding:18px;box-shadow:0 28px 80px rgba(0,0,0,0.85);color:#f8fafc;">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                    <div>
                        <div style="font-size:16px;font-weight:900;">🎁 Wrapped 2026 Sharecard Studio</div>
                        <div style="font-size:11px;color:#94a3b8;">Artists einzeln &amp; endlose Varianten generieren</div>
                    </div>
                    <button type="button" id="wsc-close" style="width:32px;height:32px;border-radius:999px;background:rgba(255,255,255,0.1);color:#fff;border:none;font-weight:900;cursor:pointer;">✕</button>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
                    <select id="wsc-card-sel" style="width:100%;background:#1e293b;color:#fff;border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:8px 10px;font-size:12px;font-weight:700;">
                        ${CARDS.map((c, i) => `<option value="${i}">${c.label}</option>`).join('')}
                    </select>
                    <select id="wsc-theme-sel" style="width:100%;background:#1e293b;color:#fff;border:1px solid rgba(255,255,255,0.18);border-radius:12px;padding:8px 10px;font-size:12px;font-weight:700;">
                        ${THEMES.map((t, i) => `<option value="${i}">${t.name}</option>`).join('')}
                    </select>
                </div>
                <div style="display:flex;justify-content:center;margin-bottom:12px;">
                    <canvas id="wsc-canvas" width="1080" height="1350" style="width:min(280px,72vw);height:auto;border-radius:18px;border:1px solid rgba(255,255,255,0.2);box-shadow:0 18px 46px rgba(0,0,0,0.65);"></canvas>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
                    <button type="button" id="wsc-next-btn" style="padding:10px 12px;border-radius:14px;border:1px solid rgba(168,85,247,0.5);background:linear-gradient(135deg,rgba(139,92,246,0.28),rgba(56,189,248,0.25));color:#fff;font-size:12px;font-weight:800;cursor:pointer;">🎲 Neue Variante</button>
                    <button type="button" id="wsc-dl-btn" style="padding:10px 12px;border-radius:14px;border:none;background:#1db954;color:#051409;font-size:12px;font-weight:900;cursor:pointer;">⬇️ PNG speichern</button>
                </div>
                <button type="button" id="wsc-share-btn" style="width:100%;padding:10px 12px;border-radius:14px;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.08);color:#fff;font-size:12px;font-weight:800;cursor:pointer;">📤 Sharecard direkt teilen</button>
            </div>`;
        document.body.appendChild(ov);

        ov.addEventListener('click', (e) => { if (e.target === ov) ov.style.display = 'none'; });
        document.getElementById('wsc-close').onclick = () => { ov.style.display = 'none'; };
        document.getElementById('wsc-card-sel').onchange = (e) => { curCardIdx = Number(e.target.value); renderStudioCard(); };
        document.getElementById('wsc-theme-sel').onchange = (e) => { curThemeIdx = Number(e.target.value); renderStudioCard(); };
        document.getElementById('wsc-next-btn').onclick = () => {
            variantSeed += 1;
            curCardIdx = (curCardIdx + 1) % CARDS.length;
            curThemeIdx = (curThemeIdx + 1) % THEMES.length;
            document.getElementById('wsc-card-sel').value = String(curCardIdx);
            document.getElementById('wsc-theme-sel').value = String(curThemeIdx);
            renderStudioCard();
        };
        document.getElementById('wsc-dl-btn').onclick = () => {
            const c = document.getElementById('wsc-canvas');
            const a = document.createElement('a');
            a.download = `gamingpig-wrapped-2026-${CARDS[curCardIdx].id}.png`;
            a.href = c.toDataURL('image/png');
            a.click();
        };
        document.getElementById('wsc-share-btn').onclick = async () => {
            const c = document.getElementById('wsc-canvas');
            c.toBlob(async (blob) => {
                if (blob && navigator.share && navigator.canShare) {
                    const file = new File([blob], `gamingpig-wrapped-${CARDS[curCardIdx].id}.png`, { type: 'image/png' });
                    if (navigator.canShare({ files: [file] })) {
                        try { await navigator.share({ title: 'Gamingpig Spotify Wrapped 2026', files: [file] }); return; } catch (_) {}
                    }
                }
                document.getElementById('wsc-dl-btn').click();
            }, 'image/png');
        };
        return ov;
    }

    window.openWrappedSharecardStudio = function (initialCardId) {
        if (typeof window.closeSharecardPicker === 'function') window.closeSharecardPicker();
        const ov = ensureStudioModal();
        if (initialCardId) {
            const idx = CARDS.findIndex(c => c.id === initialCardId);
            if (idx >= 0) curCardIdx = idx;
        }
        document.getElementById('wsc-card-sel').value = String(curCardIdx);
        document.getElementById('wsc-theme-sel').value = String(curThemeIdx);
        ov.style.display = 'flex';
        renderStudioCard();
    };
})();
