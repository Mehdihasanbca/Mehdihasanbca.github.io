// Shared by the homepage and the jobs page. Validate calendar dates before comparing.
async function loadAvcJobs() {
  const response = await fetch('data/jobs.json', { cache: 'no-store', signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error('Board unavailable');
  const { jobs } = await response.json();
  if (!Array.isArray(jobs)) throw new Error('Invalid board');
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const valid = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
  return jobs.filter(job =>
    job && ['open','closing-soon'].includes(job.status) &&
    ['id','title','country','category','summary','slug'].every(key => typeof job[key] === 'string' && job[key].trim()) &&
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(job.slug) &&
    [job.publishedAt, job.validThrough, job.lastVerifiedAt].every(valid) &&
    job.publishedAt <= today && today <= job.validThrough &&
    job.lastVerifiedAt <= today && Date.parse(today) - Date.parse(job.lastVerifiedAt) <= 14 * 86400000
  ).sort((a,b) => a.validThrough.localeCompare(b.validThrough));
}

(async () => {
  const panel = document.getElementById('vacancies');
  if (!panel) return;
  const board = panel.querySelector('a');
  try {
    const current = await loadAvcJobs();
    if (!current.length) {
      panel.prepend('No current openings listed. You can still submit your profile for future roles. ');
      return;
    }
    for (const job of current.slice(0,3)) {
      const link = document.createElement('a');
      link.className = 'row';
      link.href = 'jobs.html#job-' + encodeURIComponent(job.id);
      link.textContent = [job.title, job.country, 'Apply by ' + job.validThrough].join(' · ');
      panel.insertBefore(link, board);
    }
  } catch {
    panel.prepend('We couldn’t load openings here. ');
  }
})();
