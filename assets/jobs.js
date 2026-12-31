(() => {
  const byId = id => document.getElementById(id);
  const filters = byId('filters');
  if (!filters) return;
  const query = byId('query'), country = byId('country'), trade = byId('trade');
  const sort = byId('sort'), results = byId('results'), retry = byId('retry');
  const message = byId('message'), hint = byId('hint');
  const date = value => new Date(value).toLocaleDateString('en-IN', {
    day:'numeric', month:'short', year:'numeric', timeZone:'UTC'
  });
  let jobs = [];
  function add(parent, tag, text, href) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (href) node.href = href;
    parent.append(node);
    return node;
  }
  function card(j) {
    const item = add(results,'article');
    item.id = 'job-' + j.id;
    add(item,'small',[j.id, j.category, j.status === 'closing-soon' ? 'Closing soon' : ''].filter(Boolean).join(' · '));
    add(item,'h3',j.title);
    add(item,'strong',[j.city, j.country].filter(Boolean).join(', '));
    add(item,'p',j.summary);
    if (j.salaryDisplay) add(item,'p','Pay: ' + j.salaryDisplay);
    if (j.requirements) add(item,'p','Requirements: ' + j.requirements);
    if (j.benefits) add(item,'p','Benefits: ' + j.benefits);
    add(item,'p','Apply by ' + date(j.validThrough) + ' · Last checked ' + date(j.lastVerifiedAt));
    const actions = add(item,'div');
    actions.className = 'actions';
    const detail = 'vacancies/' + j.slug + '.html';
    add(actions,'a','Apply →','apply.html?source=jobs&job=' + encodeURIComponent(j.id)).className = 'btn';
    add(actions,'a','View details',detail);
    const share = [j.title,j.country,j.salaryDisplay,new URL(detail,location.href).href].filter(Boolean).join(' · ');
    add(actions,'a','Share on WhatsApp ↗','https://wa.me/?text=' + encodeURIComponent(share));
  }
  function render() {
    const words = query.value.trim().toLowerCase().split(/\s+/);
    const matches = jobs.filter(j => {
      const text = [j.title,j.id,j.city,j.country,j.category,j.requirements,j.summary].join(' ').toLowerCase();
      return (!country.value || country.value === j.country) && (!trade.value || trade.value === j.category)
        && words.every(word => text.includes(word));
    });
    if (sort.value === 'recent') matches.sort((a,b) => b.publishedAt.localeCompare(a.publishedAt));
    results.replaceChildren();
    message.textContent = matches.length ? matches.length + (matches.length === 1 ? ' opening' : ' openings') : 'No matching jobs';
    hint.textContent = matches.length ? '' : 'Try a different spelling or clear the filters.';
    matches.forEach(card);
  }
  async function start() {
    retry.hidden = true;
    message.textContent = 'Checking openings…';
    hint.textContent = '';
    try {
      jobs = await loadAvcJobs();
    } catch {
      message.textContent = 'Unable to load jobs';
      hint.textContent = 'Check your connection and try again.';
      retry.hidden = false;
      return;
    }
    if (!jobs.length) {
      message.textContent = 'No current openings';
      hint.textContent = 'Submit your profile for future roles or follow our WhatsApp channel for new listings.';
      byId('intro').textContent = 'We list jobs here while applications are open.';
      return;
    }
    for (const [select, key] of [[country,'country'],[trade,'category']]) {
      const options = [...new Set(jobs.map(j => j[key]))].sort();
      options.forEach(value => select.add(new Option(value,value)));
    }
    byId('intro').hidden = true;
    filters.hidden = false;
    sort.hidden = jobs.length < 2;
    query.value = new URLSearchParams(location.search).get('q')?.slice(0,100) || '';
    render();
    const target = jobs.find(j => location.hash === '#job-' + encodeURIComponent(j.id));
    if (target) byId('job-' + target.id)?.scrollIntoView();
  }
  filters.oninput = render;
  filters.onsubmit = event => { event.preventDefault(); render(); };
  filters.onreset = () => {
    sort.selectedIndex = 0;
    history.replaceState(null,'',location.pathname);
    requestAnimationFrame(() => { render(); query.focus(); });
  };
  sort.onchange = render;
  retry.onclick = start;
  start();
})();
