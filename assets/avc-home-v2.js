(async () => {
  const panel = document.getElementById('vacancies');
  const board = panel.querySelector('a');
  try {
    const response = await fetch('data/jobs.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Board unavailable');
    const { jobs } = await response.json();
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
    const current = jobs.filter(job =>
      ['open','closing-soon'].includes(job.status) && job.title &&
      /^\d{4}-\d{2}-\d{2}$/.test(job.validThrough) && job.validThrough >= today &&
      (!job.publishedAt || job.publishedAt.slice(0,10) <= today)
    ).sort((a,b) => a.validThrough.localeCompare(b.validThrough));
    if (!current.length) {
      panel.prepend('No current openings listed. You can still submit your profile for future roles. ');
      return;
    }
    for (const job of current.slice(0,3)) {
      const link = document.createElement('a');
      link.className = 'row';
      link.href = 'jobs.html#job-' + encodeURIComponent(job.id);
      link.textContent = [job.title, job.country, 'Apply by ' + job.validThrough].filter(Boolean).join(' · ');
      panel.insertBefore(link, board);
    }
  } catch {
    panel.prepend('We couldn’t load openings here. ');
  }
})();
