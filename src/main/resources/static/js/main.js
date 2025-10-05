// Uses jQuery which is loaded from CDN in the HTML

// ---------- Sample steps content ----------
const steps = [
  {id:'intro', title:'Introduction', desc:'Overview & goal', html:`
    <h2 class="section-title">Introduction</h2>
    <div class="section-body">
      <p>This guided journey walks a reader through the full lifecycle of a blog post — from motivation and background to a code walkthrough and final notes.</p>
      <p>Use the Next / Previous buttons, or click any step on the left to jump.</p>
    </div>
  `},

  {id:'what-to-learn', title:"What you'll learn", desc:'Learning outcomes', html:`
    <h2 class="section-title">What you'll learn</h2>
    <div class="section-body">
      <ul>
        <li>How to structure a long-form technical post into bite-sized steps.</li>
        <li>How to guide readers with a progress UI and notes.</li>
        <li>How to collect comments/feedback inline.</li>
      </ul>
    </div>
  `},

  {id:'background', title:'Background', desc:'Context & setup', html:`
    <h2 class="section-title">Background</h2>
    <div class="section-body">
      <p>Provide context here — prerequisites, problem domain, and any previous work or assumptions.</p>
    </div>
  `},

  {id:'problem', title:'The Problem', desc:'What's the issue?', html:`
    <h2 class="section-title">The Problem</h2>
    <div class="section-body">
      <p>Clearly state the problem you're solving. Use examples and short code snippets if helpful.</p>
    </div>
  `},

  {id:'solution', title:'Solution', desc:'High level approach', html:`
    <h2 class="section-title">Solution</h2>
    <div class="section-body">
      <p>Describe the approach at a high level before diving into details. Include diagrams or bullet lists for clarity.</p>
    </div>
  `},

  {id:'code', title:'Code Walkthrough', desc:'Step-by-step code', html:`
    <h2 class="section-title">Code Walkthrough</h2>
    <div class="section-body">
      <p>Break the code into meaningful chunks. Explain the why behind each section, not just the what.</p>
      <pre style="background:#0f172a;color:#d1fae5;padding:12px;border-radius:8px;overflow:auto">// Example: pseudo-code
function greet(name){
  return \`Hello \${name}\`;
}</pre>
    </div>
  `},

  {id:'conclusion', title:'Conclusion', desc:'Wrap up & next steps', html:`
    <h2 class="section-title">Conclusion</h2>
    <div class="section-body">
      <p>Summarize learnings, provide next steps and links to related posts or references.</p>
    </div>
  `},

  {id:'comments', title:'Comments & Feedback', desc:'Share thoughts', html:`
    <h2 class="section-title">Comments & Feedback</h2>
    <div class="section-body comments">
      <form id="commentForm">
        <div style="display:flex;gap:8px;margin-bottom:8px">
          <input type="text" id="commentName" placeholder="Your name" style="flex:0 0 180px;padding:8px;border-radius:8px;border:1px solid rgba(15,23,42,0.06)" required />
          <input type="text" id="commentEmail" placeholder="Email (optional)" style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(15,23,42,0.06)" />
        </div>
        <textarea id="commentText" placeholder="Write a comment..." style="width:100%;padding:10px;border-radius:8px;border:1px solid rgba(15,23,42,0.06);min-height:80px" required></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <div class="small">Comments are saved locally for demo.</div>
          <div>
            <button class="btn btn-secondary" type="reset">Clear</button>
            <button class="btn btn-primary" type="submit">Post</button>
          </div>
        </div>
      </form>

      <div id="commentsList" style="margin-top:12px"></div>
    </div>
  `}
];

// ---------- Utilities ----------
function escapeHtml(str){
  return String(str).replace(/[&<>"'`]/g, function(s){
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'})[s];
  });
}

function saveProgress(index){
  localStorage.setItem('blogJourneyIndex', index);
  localStorage.setItem('blogJourneySavedAt', new Date().toISOString());
  $('#saveStatus').text('Saved ' + new Date().toLocaleTimeString());
}

function renderStepsList(activeIndex){
  const $list = $('#stepsList').empty();
  steps.forEach((s, i)=>{
    const $item = $(`
      <div class="step-item" data-index="${i}" role="button" tabindex="0">
        <div class="step-badge">${i+1}</div>
        <div class="step-meta">
          <div class="step-title">${escapeHtml(s.title)}</div>
          <div class="step-desc">${escapeHtml(s.desc)}</div>
        </div>
      </div>
    `);
    if(i===activeIndex) $item.addClass('active');
    $item.on('click keypress',function(e){ if(e.type==='click' || (e.type==='keypress' && (e.key==='Enter'||e.key===' '))){ goToStep(i); } });
    $list.append($item);
  });
}

function renderContent(index){
  const s = steps[index];
  $('#contentArea').hide().html(s.html).fadeIn(250);
  $('#progressBar').css('width', ((index+1)/steps.length*100) + '%');
  $('#progressLabel').text(`Step ${index+1} of ${steps.length}`);
  $('.step-item').removeClass('active');
  $(`.step-item[data-index="${index}"]`).addClass('active');
  $('#prevBtn').prop('disabled', index===0);
  $('#nextBtn').text(index===steps.length-1 ? 'Finish' : 'Next →');
  $('#finishBox').toggle(index===steps.length-1);
  saveProgress(index);
}

function goToStep(i){
  i = Math.max(0, Math.min(i, steps.length-1));
  history.replaceState(null, '', `#${steps[i].id}`);
  renderContent(i);
}

function renderComments(){
  const data = JSON.parse(localStorage.getItem('blogJourneyComments')||'[]');
  const $c = $('#commentsList').empty();
  if(data.length===0){ $c.append('<div class="small">No comments yet — be the first!</div>'); return; }
  data.slice().reverse().forEach(c=>{
    $c.append(`<div class="comment"><strong>${escapeHtml(c.name)}</strong><div class="small">${escapeHtml(new Date(c.at).toLocaleString())}</div><div style="margin-top:8px">${escapeHtml(c.text)}</div></div>`);
  });
}

function addComment(name,email,text){
  const cur = JSON.parse(localStorage.getItem('blogJourneyComments')||'[]');
  cur.push({name, email, text, at:new Date().toISOString()});
  localStorage.setItem('blogJourneyComments', JSON.stringify(cur));
  renderComments();
}

// ---------- Initialization & events ----------
$(function(){
  const initialIndex = (()=>{
    const hash = location.hash.replace('#','');
    const found = steps.findIndex(s=>s.id===hash);
    const saved = parseInt(localStorage.getItem('blogJourneyIndex'));
    if(found>=0) return found;
    if(!isNaN(saved)) return saved;
    return 0;
  })();

  renderStepsList(initialIndex);
  goToStep(initialIndex);
  renderComments();

  $('#nextBtn').on('click', function(){
    const idx = Math.min(steps.length-1, parseInt(localStorage.getItem('blogJourneyIndex')||0) + 1);
    if(idx===steps.length-1){
      goToStep(idx);
      $('#finishBox').hide().fadeIn(300).css('transform','scale(1.01)');
      setTimeout(()=>$('#finishBox').css('transform','none'),350);
    } else goToStep(idx);
  });

  $('#prevBtn').on('click', function(){
    const idx = Math.max(0, parseInt(localStorage.getItem('blogJourneyIndex')||0) - 1);
    goToStep(idx);
  });

  $('#toggleAll').on('click', function(){
    if($(this).data('all')){
      $(this).data('all',false).text('Toggle All');
      const idx = parseInt(localStorage.getItem('blogJourneyIndex')||0);
      goToStep(idx);
    } else {
      $(this).data('all',true).text('Show single');
      const html = steps.map(s=>`<section style="margin-bottom:22px">${s.html}</section>`).join('');
      $('#contentArea').hide().html(html).fadeIn(220);
      $('#progressBar').css('width','100%');
      $('#progressLabel').text(`All steps`);
    }
  });

  $('#resetProgress').on('click', function(){
    if(confirm('Reset saved progress and comments?')){
      localStorage.removeItem('blogJourneyIndex');
      localStorage.removeItem('blogJourneyComments');
      localStorage.removeItem('blogJourneySavedAt');
      $('#saveStatus').text('—');
      renderComments();
      goToStep(0);
    }
  });

  // comment form
  $(document).on('submit','#commentForm', function(e){
    e.preventDefault();
    const name = $('#commentName').val().trim() || 'Anonymous';
    const email = $('#commentEmail').val().trim();
    const text = $('#commentText').val().trim();
    if(!text) return alert('Please write a comment.');
    addComment(name,email,text);
    this.reset();
  });

  // keyboard navigation
  $(document).on('keydown', function(e){
    if(e.key==='ArrowRight') $('#nextBtn').click();
    if(e.key==='ArrowLeft') $('#prevBtn').click();
    if(e.key==='Home') goToStep(0);
    if(e.key==='End') goToStep(steps.length-1);
  });

  // touch swipe (simple)
  let touchStartX = null;
  $('.content-card').on('touchstart', function(e){
    touchStartX = e.originalEvent.touches[0].clientX;
  });
  $('.content-card').on('touchend', function(e){
    if(touchStartX==null) return;
    const dx = e.originalEvent.changedTouches[0].clientX - touchStartX;
    if(dx>60) $('#prevBtn').click();
    if(dx<-60) $('#nextBtn').click();
    touchStartX = null;
  });

  // autosave timestamp display (every 10s)
  setInterval(()=>{
    const at = localStorage.getItem('blogJourneySavedAt');
    if(at) $('#saveStatus').text('Saved ' + new Date(at).toLocaleTimeString());
  }, 10000);
});