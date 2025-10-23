import cron from 'node-cron';

export const startSchedulers = () => {
  console.log('Starting schedulers...');

  // Example: Run a job every minute
  cron.schedule('* * * * *', () => {
    console.log('Running a scraper job every minute');
    // Here you would call a scraper function, e.g., scrapeBIData();
  });

  // Add other schedules here
};
