/* DX-BAIT 3.0 arcade modules
 * Original, canvas-based mini-games for the browser simulator.
 * No external assets, audio, network access, radio APIs, or hardware calls.
 */
(() => {
  'use strict';
  const root = document.getElementById('gamePreview');
  if (!root) return;
  let timer = 0, raf = 0, keyHandler = null, extraCleanup = null, running = false;
  const names = ['Pac-Man', 'Tetris', 'Snake', 'Flappy Bird', 'Breakout'];
  const byId = id => document.getElementById(id);
  const setStatus = value => { const el = byId('arcadeStatus'); if (el) el.textContent = value; };
  const setScore = value => { const el = byId('arcadeScore'); if (el) el.textContent = String(value); };
  function stop() {
    running = false;
    if (timer) clearInterval(timer);
    if (raf) cancelAnimationFrame(raf);
    if (keyHandler) document.removeEventListener('keydown', keyHandler, true);
    if (extraCleanup) extraCleanup();
    timer = 0; raf = 0; keyHandler = null; extraCleanup = null;
  }
  function bindKeys(handler) {
    keyHandler = event => {
      const tag = event.target && event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const handled = handler(event.key.toLowerCase(), event);
      if (handled) { event.preventDefault(); event.stopImmediatePropagation(); }
    };
    document.addEventListener('keydown', keyHandler, true);
  }
  function shell(name, instructions) {
    stop();
    root.innerHTML =
      '<div style="width:100%;text-align:left">' +
      '<div class="row" style="justify-content:space-between;margin-bottom:10px">' +
      '<div><b>' + name + '</b><div class="tiny">DX-BAIT ARCADE · LOCAL GAME</div></div>' +
      '<div class="row"><span class="tiny">SCORE</span><b id="arcadeScore">0</b></div></div>' +
      '<canvas id="arcadeCanvas" width="520" height="320" tabindex="0" aria-label="' + name + ' game canvas" style="display:block;width:100%;max-width:520px;height:auto;background:#030b15;border:1px solid #28527a;border-radius:10px;margin:auto"></canvas>' +
      '<div id="arcadeStatus" class="tiny" role="status" style="margin:9px 0">READY · PRESS START</div>' +
      '<p class="muted" style="font-size:12px;margin:4px 0 10px">' + instructions + '</p>' +
      '<div class="row" style="justify-content:center">' +
      '<button id="arcadeStart">Start / Restart</button><button id="arcadeBack">Back to games</button>' +
      '<button data-pad="left">◀</button><button data-pad="up">▲</button><button data-pad="down">▼</button><button data-pad="right">▶</button><button data-pad="action">ACTION</button>' +
      '</div></div>';
    const canvas = byId('arcadeCanvas'), ctx = canvas.getContext('2d');
    byId('arcadeBack').onclick = () => {
      stop();
      root.textContent = 'Select one of the five games to play.';
    };
    byId('arcadeStart').onclick = () => launch();
    root.querySelectorAll('[data-pad]').forEach(button => {
      button.addEventListener('click', () => input(button.dataset.pad));
    });
    let launch = () => {};
    let input = () => {};
    return {
      canvas, ctx,
      setLaunch(fn) { launch = fn; },
      setInput(fn) { input = fn; },
      setStatus, setScore,
      setTimer(fn, ms) { timer = setInterval(fn, ms); },
      frame(fn) { raf = requestAnimationFrame(fn); },
      stop, setRunning(value) { running = value; },
      isRunning() { return running; }
    };
  }

  function playSnake() {
    const ui = shell('Snake', 'Use arrow keys or the direction buttons. Eat the blue dots; avoid walls and your own trail.');
    const c = ui.canvas, x = ui.ctx, cell = 20, cols = 26, rows = 16;
    c.width = cols * cell; c.height = rows * cell;
    let snake, dir, next, food, score;
    function draw() {
      x.fillStyle = '#030b15'; x.fillRect(0, 0, c.width, c.height);
      x.strokeStyle = '#102b43'; x.lineWidth = 1;
      for (let i = 0; i <= cols; i++) { x.beginPath(); x.moveTo(i * cell, 0); x.lineTo(i * cell, c.height); x.stroke(); }
      for (let i = 0; i <= rows; i++) { x.beginPath(); x.moveTo(0, i * cell); x.lineTo(c.width, i * cell); x.stroke(); }
      x.fillStyle = '#72d8ff'; x.beginPath(); x.arc((food.x + .5) * cell, (food.y + .5) * cell, 6, 0, Math.PI * 2); x.fill();
      snake.forEach((p, i) => { x.fillStyle = i ? '#277fc5' : '#a8e6ff'; x.fillRect(p.x * cell + 1, p.y * cell + 1, cell - 2, cell - 2); });
    }
    function spawnFood() {
      let p;
      do { p = {x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows)}; }
      while (snake.some(s => s.x === p.x && s.y === p.y));
      food = p;
    }
    function end(message) { ui.setRunning(false); ui.setStatus(message + ' · SCORE ' + score + ' · RESTART TO PLAY'); }
    function tick() {
      if (!ui.isRunning()) return;
      dir = next;
      const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
      const eating = head.x === food.x && head.y === food.y;
      if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows ||
          snake.slice(0, eating ? snake.length : -1).some(p => p.x === head.x && p.y === head.y)) {
        end('GAME OVER'); return;
      }
      snake.unshift(head);
      if (eating) { score += 10; ui.setScore(score); spawnFood(); }
      else snake.pop();
      draw();
    }
    function start() {
      snake = [{x: 8, y: 8}, {x: 7, y: 8}, {x: 6, y: 8}];
      dir = {x: 1, y: 0}; next = dir; score = 0; ui.setScore(0); spawnFood();
      ui.setRunning(true); ui.setStatus('RUNNING · ARROWS / WASD'); draw();
      ui.setTimer(tick, 115);
    }
    function change(d) {
      if (d === 'up' && dir.y !== 1) next = {x: 0, y: -1};
      if (d === 'down' && dir.y !== -1) next = {x: 0, y: 1};
      if (d === 'left' && dir.x !== 1) next = {x: -1, y: 0};
      if (d === 'right' && dir.x !== -1) next = {x: 1, y: 0};
    }
    ui.setInput(change);
    bindKeys(key => { const map = {arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'}; if (map[key]) { change(map[key]); return true; } return false; });
    ui.setLaunch(start); start();
  }

  function playBreakout() {
    const ui = shell('Breakout', 'Move with left/right or A/D. Use the paddle to bounce the ball and clear every block. Move the pointer over the playfield on desktop.');
    const c = ui.canvas, x = ui.ctx; c.width = 520; c.height = 320;
    let paddle, ball, bricks, score, lives, left = false, right = false, last = 0;
    function build() {
      bricks = [];
      for (let row = 0; row < 5; row++) for (let col = 0; col < 10; col++)
        bricks.push({x: 18 + col * 49, y: 28 + row * 23, w: 42, h: 14, alive: true});
    }
    function draw() {
      x.fillStyle = '#030b15'; x.fillRect(0,0,c.width,c.height);
      x.fillStyle = '#277fc5'; bricks.filter(b=>b.alive).forEach(b=>x.fillRect(b.x,b.y,b.w,b.h));
      x.fillStyle = '#a8e6ff'; x.fillRect(paddle.x,paddle.y,paddle.w,paddle.h);
      x.beginPath(); x.arc(ball.x,ball.y,ball.r,0,Math.PI*2); x.fill();
      x.fillStyle = '#8ba6c2'; x.font = '12px monospace'; x.fillText('LIVES '+lives, 12, 310);
    }
    function end(msg) { ui.setRunning(false); ui.setStatus(msg + ' · SCORE ' + score + ' · RESTART TO PLAY'); }
    function frame(t) {
      if (!ui.isRunning()) return;
      const dt = Math.min(2, (t - (last || t)) / 16.67); last = t;
      if (left) paddle.x -= 6 * dt;
      if (right) paddle.x += 6 * dt;
      paddle.x = Math.max(0, Math.min(c.width-paddle.w, paddle.x));
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < ball.r || ball.x > c.width-ball.r) ball.vx *= -1;
      if (ball.y < ball.r) ball.vy = Math.abs(ball.vy);
      if (ball.y + ball.r >= paddle.y && ball.x >= paddle.x && ball.x <= paddle.x+paddle.w && ball.vy > 0) {
        ball.vy = -Math.abs(ball.vy); ball.vx = ((ball.x-(paddle.x+paddle.w/2))/(paddle.w/2))*4.2;
      }
      for (const b of bricks) if (b.alive && ball.x>b.x-6 && ball.x<b.x+b.w+6 && ball.y>b.y-6 && ball.y<b.y+b.h+6) {
        b.alive = false; ball.vy *= -1; score += 10; ui.setScore(score); break;
      }
      if (ball.y > c.height) { lives--; if (lives <= 0) { draw(); end('GAME OVER'); return; } ball = {x:260,y:245,vx:2.8,vy:-3.8,r:6}; }
      if (bricks.every(b=>!b.alive)) { draw(); end('YOU WIN'); return; }
      draw(); ui.frame(frame);
    }
    function start() { paddle={x:220,y:286,w:80,h:9};ball={x:260,y:245,vx:2.8,vy:-3.8,r:6};score=0;lives=3;last=0;left=false;right=false;build();ui.setScore(0);ui.setRunning(true);ui.setStatus('RUNNING · CLEAR THE BLOCKS');ui.frame(frame); }
    function move(d) { if(d==='left')paddle.x-=22;if(d==='right')paddle.x+=22; }
    ui.setInput(move);
    bindKeys(key=>{if(key==='arrowleft'||key==='a'){left=true;return true}if(key==='arrowright'||key==='d'){right=true;return true}return false;});
    const releaseKey = e=>{if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')left=false;if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')right=false;};
    document.addEventListener('keyup', releaseKey);
    extraCleanup = () => document.removeEventListener('keyup', releaseKey);
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();paddle.x=(e.clientX-r.left)/r.width*c.width-paddle.w/2;});
    ui.setLaunch(start); start();
  }

  function playFlappy() {
    const ui = shell('Flappy Bird', 'Tap/click the playfield or press Space / the ACTION button to flap. Fly through the gaps without touching pipes or the floor.');
    const c = ui.canvas, x = ui.ctx; c.width=480;c.height=320;
    let bird, pipes, score, frameNo, last=0;
    function draw() {
      x.fillStyle='#071a2b';x.fillRect(0,0,c.width,c.height);
      x.fillStyle='#103451';for(let i=0;i<9;i++)x.fillRect((i*73+frameNo*-.3)%520,35+(i%3)*36,24,2);
      x.fillStyle='#3a91d5';pipes.forEach(p=>{x.fillRect(p.x,0,48,p.top);x.fillRect(p.x,p.top+104,48,c.height-p.top-104);});
      x.fillStyle='#ffe08a';x.beginPath();x.arc(bird.x,bird.y,11,0,Math.PI*2);x.fill();
      x.fillStyle='#a8e6ff';x.fillRect(0,c.height-8,c.width,8);
    }
    function end(msg) { ui.setRunning(false);ui.setStatus(msg+' · SCORE '+score+' · RESTART TO PLAY'); }
    function flap(){if(!ui.isRunning())return;bird.vy=-5.2;}
    function frame(t){
      if(!ui.isRunning())return;
      const dt=Math.min(2.2,(t-(last||t))/16.67);last=t;frameNo++;
      bird.vy+=.27*dt;bird.y+=bird.vy*dt;
      pipes.forEach(p=>p.x-=2.5*dt);
      if(pipes.length&&pipes[0].x<-55){pipes.shift();score++;ui.setScore(score);}
      if(!pipes.length||pipes[pipes.length-1].x<275)pipes.push({x:500,top:48+Math.random()*125,scored:false});
      for(const p of pipes){if(bird.x+9>p.x&&bird.x-9<p.x+48&&(bird.y-9<p.top||bird.y+9>p.top+104)){draw();end('FLIGHT OVER');return;}}
      if(bird.y<10||bird.y>c.height-18){draw();end('FLIGHT OVER');return;}
      draw();ui.frame(frame);
    }
    function start(){bird={x:92,y:150,vy:0};pipes=[];score=0;frameNo=0;last=0;ui.setScore(0);ui.setRunning(true);ui.setStatus('RUNNING · SPACE / TAP TO FLAP');ui.frame(frame);}
    ui.setInput(d=>{if(d==='action'||d==='up')flap();});
    bindKeys(key=>{if(key===' '||key==='arrowup'||key==='w'){flap();return true;}return false;});
    c.addEventListener('pointerdown',flap);
    ui.setLaunch(start);start();
  }

  function playTetris() {
    const ui = shell('Tetris', 'Move left/right, rotate with Up or ACTION, soft-drop with Down, and hard-drop with Space. Clear full rows to score.');
    const c=ui.canvas,x=ui.ctx,cols=10,rows=18,cell=18;c.width=cols*cell;c.height=rows*cell;
    const forms=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]]];
    let board,piece,score,last=0,drop=0;
    function clone(m){return m.map(row=>row.slice());}
    function spawn(){const shape=clone(forms[Math.floor(Math.random()*forms.length)]);piece={shape,x:Math.floor((cols-shape[0].length)/2),y:0};if(collide(piece.x,piece.y,piece.shape))end('STACK LOCKED');}
    function collide(px,py,shape){for(let y=0;y<shape.length;y++)for(let xx=0;xx<shape[y].length;xx++)if(shape[y][xx]){const bx=px+xx,by=py+y;if(bx<0||bx>=cols||by>=rows||(by>=0&&board[by][bx]))return true;}return false;}
    function merge(){piece.shape.forEach((row,y)=>row.forEach((v,xx)=>{if(v&&piece.y+y>=0)board[piece.y+y][piece.x+xx]=1;}));let cleared=0;for(let y=rows-1;y>=0;y--)if(board[y].every(Boolean)){board.splice(y,1);board.unshift(Array(cols).fill(0));cleared++;y++;}if(cleared){score+=[0,100,300,500,800][cleared];ui.setScore(score);}spawn();}
    function rotate(m){return m[0].map((_,i)=>m.map(row=>row[i]).reverse());}
    function draw(){x.fillStyle='#030b15';x.fillRect(0,0,c.width,c.height);for(let y=0;y<rows;y++)for(let xx=0;xx<cols;xx++)if(board[y][xx]){x.fillStyle='#277fc5';x.fillRect(xx*cell+1,y*cell+1,cell-2,cell-2);}if(piece)piece.shape.forEach((row,y)=>row.forEach((v,xx)=>{if(v){x.fillStyle='#72d8ff';x.fillRect((piece.x+xx)*cell+1,(piece.y+y)*cell+1,cell-2,cell-2);}}));}
    function end(msg){ui.setRunning(false);ui.setStatus(msg+' · SCORE '+score+' · RESTART TO PLAY');}
    function step(){if(!ui.isRunning())return;if(!collide(piece.x,piece.y+1,piece.shape))piece.y++;else merge();draw();}
    function start(){board=Array.from({length:rows},()=>Array(cols).fill(0));score=0;drop=0;last=0;ui.setScore(0);ui.setRunning(true);spawn();ui.setStatus('RUNNING · BUILD AND CLEAR ROWS');draw();ui.setTimer(step,520);}
    function move(d){if(!ui.isRunning())return;if(d==='left'&&!collide(piece.x-1,piece.y,piece.shape))piece.x--;if(d==='right'&&!collide(piece.x+1,piece.y,piece.shape))piece.x++;if(d==='down')step();if(d==='up'){const r=rotate(piece.shape);if(!collide(piece.x,piece.y,r))piece.shape=r;}if(d==='action'&&ui.isRunning()){while(!collide(piece.x,piece.y+1,piece.shape))piece.y++;step();}draw();}
    ui.setInput(move);
    bindKeys(key=>{const map={arrowleft:'left',a:'left',arrowright:'right',d:'right',arrowdown:'down',s:'down',arrowup:'up',w:'up',' ':'action'};if(map[key]){move(map[key]);return true;}return false;});
    ui.setLaunch(start);start();
  }

  function playPacMan() {
    const ui=shell('Pac-Man', 'Original maze-chase demo: collect the dots, avoid the roaming chasers, and use the direction buttons or arrow keys. This is a new sample maze with simple geometric artwork.');
    const c=ui.canvas,x=ui.ctx,cell=22,mapRows=[
      '###################','#........#........#','#.###.##.#.##.###.#','#o#...#.....#...#o#','#.#.#.#.###.#.#.#.#','#...#.........#...#','###.#.##.##.##.#.###','#......#.#.#......#','###.#.##.##.##.#.###','#...#.........#...#','#.#.#.#.###.#.#.#.#','#o#...#.....#...#o#','#.###.##.#.##.###.#','#........#........#','###################'
    ];
    const maze=mapRows.map(s=>s.slice(0,19).split('')),cols=19,rows=15;c.width=cols*cell;c.height=rows*cell;
    let pellets,player,ghosts,score,dir,last=0;
    function wall(px,py){return py<0||py>=rows||px<0||px>=cols||maze[py][px]==='#';}
    function draw(){x.fillStyle='#030b15';x.fillRect(0,0,c.width,c.height);for(let y=0;y<rows;y++)for(let xx=0;xx<cols;xx++){if(maze[y][xx]==='#'){x.fillStyle='#164b78';x.fillRect(xx*cell,y*cell,cell,cell);}else if(pellets[y][xx]){x.fillStyle='#a8e6ff';x.beginPath();x.arc((xx+.5)*cell,(y+.5)*cell,maze[y][xx]==='o'?4:2.3,0,Math.PI*2);x.fill();}}x.fillStyle='#ffe08a';x.beginPath();x.arc((player.x+.5)*cell,(player.y+.5)*cell,8,0,Math.PI*2);x.fill();ghosts.forEach((g,i)=>{x.fillStyle=['#ff6c8d','#76c9ff','#c58cff'][i];x.beginPath();x.arc((g.x+.5)*cell,(g.y+.5)*cell,8,Math.PI,0);x.lineTo((g.x+1)*cell,(g.y+1)*cell);x.lineTo(g.x*cell,(g.y+1)*cell);x.closePath();x.fill();});}
    function end(msg){ui.setRunning(false);ui.setStatus(msg+' · SCORE '+score+' · RESTART TO PLAY');}
    function step(){if(!ui.isRunning())return;const nx=player.x+dir.x,ny=player.y+dir.y;if(!wall(nx,ny)){player.x=nx;player.y=ny;if(pellets[ny][nx]){pellets[ny][nx]=false;score+=maze[ny][nx]==='o'?50:10;ui.setScore(score);}}for(const g of ghosts){const opts=[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}].filter(d=>!wall(g.x+d.x,g.y+d.y));if(opts.length){opts.sort((a,b)=>{const da=Math.abs(g.x+a.x-player.x)+Math.abs(g.y+a.y-player.y);const db=Math.abs(g.x+b.x-player.x)+Math.abs(g.y+b.y-player.y);return (Math.random()-.5)+((Math.random()-.5)*.15)+((Math.abs(g.x+b.x-player.x)+Math.abs(g.y+b.y-player.y))-(Math.abs(g.x+a.x-player.x)+Math.abs(g.y+a.y-player.y)))*.04;});const d=opts[0];g.x+=d.x;g.y+=d.y;}}
      if(ghosts.some(g=>g.x===player.x&&g.y===player.y)){draw();end('CAUGHT');return;}if(pellets.every(row=>row.every(v=>!v))){draw();end('MAZE CLEARED');return;}draw();}
    function start(){pellets=maze.map(row=>row.map(v=>v!== '#'));player={x:1,y:1};ghosts=[{x:17,y:1},{x:1,y:13},{x:17,y:13}];score=0;dir={x:1,y:0};last=0;ui.setScore(0);ui.setRunning(true);ui.setStatus('RUNNING · COLLECT EVERY DOT');draw();ui.setTimer(step,165);}
    function move(d){const map={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};if(map[d])dir=map[d];}
    ui.setInput(move);
    bindKeys(key=>{const map={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};if(map[key]){move(map[key]);return true;}return false;});
    c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;move(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'));});
    ui.setLaunch(start);start();
  }

  const launchers={'Pac-Man':playPacMan,'Tetris':playTetris,'Snake':playSnake,'Flappy Bird':playFlappy,'Breakout':playBreakout};
  document.querySelectorAll('[data-game]').forEach(button=>{
    const name=button.dataset.game;
    if (!names.includes(name) || !launchers[name]) return;
    button.querySelector('small').textContent='Playable local game';
    button.onclick=()=>{selectGame(name);};
  });
  function selectGame(name){root.textContent='Loading '+name+'…';launchers[name]();}
  window.addEventListener('pagehide',stop,{once:true});
})();