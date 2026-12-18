let jobs = [
  {
    id: 1,
    companyName: 'Mobile First Corp',
    position: 'React Native Developer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130,000 - $175,000',
    description: 'Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.',
    status: 'Not Applied'
  },
  {
    id: 2,
    companyName: 'WebFlow Agency',
    position: 'Web Designer & Developer',
    location: 'Los Angeles, CA',
    type: 'Part-time',
    salary: '$80,000 - $120,000',
    description: 'Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.',
    status: 'Not Applied'
  },
  {
    id: 3,
    companyName: 'DataViz Solutions',
    position: 'Data Visualization Specialist',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$125,000 - $165,000',
    description: 'Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.',
    status: 'Not Applied'
  },
  {
    id: 4,
    companyName: 'CloudFirst Inc',
    position: 'Backend Developer',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$140,000 - $190,000',
    description: 'Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.',
    status: 'Not Applied'
  },
  {
    id: 5,
    companyName: 'Innovation Labs',
    position: 'UI/UX Engineer',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110,000 - $150,000',
    description: 'Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.',
    status: 'Not Applied'
  },
  {
    id: 6,
    companyName: 'MegaCorp Solutions',
    position: 'JavaScript Developer',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130,000 - $170,000',
    description: 'Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.',
    status: 'Not Applied'
  },
  {
    id: 7,
    companyName: 'StartupXYZ',
    position: 'Full Stack Engineer',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    description: 'Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.',
    status: 'Not Applied'
  },
  {
    id: 8,
    companyName: 'TechCorp Industries',
    position: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$130,000 - $175,000',
    description: 'We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.',
    status: 'Not Applied'
  }
];

const jobsContainer = document.getElementById('jobs-container');
const jobsCount = document.getElementById('jobs-count');
const totalCount = document.getElementById('total-count');
const interviewCount = document.getElementById('interview-count');
const rejectedCount = document.getElementById('rejected-count');

let currentTab = 'all';

function showJobs() {
  let filteredJobs = jobs;
  if (currentTab === 'interview') {
    filteredJobs = jobs.filter(job => job.status === 'Interview');
  } else if (currentTab === 'rejected') {
    filteredJobs = jobs.filter(job => job.status === 'Rejected');
  }

  jobsCount.innerText = filteredJobs.length + ' jobs';
  jobsContainer.innerHTML = '';

  if (filteredJobs.length === 0) {
    jobsContainer.innerHTML = `
      <div class="bg-white rounded-lg py-10 px-4 min-h-[400px] flex flex-col justify-center items-center text-center">
        <img src="assets/jobs.png" alt="No jobs" class="w-[100px]">
        <h3 class="text-2xl font-semibold text-[#002C5C] mt-5">No jobs available</h3>
        <p class="text-[#64748B] mt-1">Check back soon for new job opportunities</p>
      </div>
    `;
    return;
  }

  for (const job of filteredJobs) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg p-4 md:p-6 space-y-5';
    card.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <h3 class="text-lg font-semibold text-[#002C5C]">${job.companyName}</h3>
          <p class="text-[#64748B] mt-1">${job.position}</p>
        </div>
        <button class="delete-btn w-8 h-8 rounded-full border border-[#EAECEF] flex justify-center items-center" data-id="${job.id}">
          <svg class="w-4 h-4 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>

      <p class="text-sm text-[#64748B]">${job.location} • ${job.type} • ${job.salary}</p>

      <div>
        <span class="inline-block px-3 py-2 rounded bg-[#EEF4FF] text-sm font-medium text-[#002C5C] uppercase">${job.status}</span>
        <p class="text-sm text-[#323B49] mt-2">${job.description}</p>
      </div>

      <div class="flex gap-2">
        <button class="interview-btn px-3 py-2 rounded border border-[#10B981] text-sm font-semibold text-[#10B981] uppercase" data-id="${job.id}">Interview</button>
        <button class="rejected-btn px-3 py-2 rounded border border-[#EF4444] text-sm font-semibold text-[#EF4444] uppercase" data-id="${job.id}">Rejected</button>
      </div>
    `;
    jobsContainer.appendChild(card);
  }
}

function updateCount() {
  let interview = 0;
  let rejected = 0;

  for (const job of jobs) {
    if (job.status === 'Interview') {
      interview++;
    } else if (job.status === 'Rejected') {
      rejected++;
    }
  }

  totalCount.innerText = jobs.length;
  interviewCount.innerText = interview;
  rejectedCount.innerText = rejected;
}

const tabs = ['all', 'interview', 'rejected'];

function changeTab(tab) {
  currentTab = tab;

  for (const name of tabs) {
    const btn = document.getElementById(name + '-tab');
    if (name === tab) {
      btn.classList.remove('bg-white', 'text-[#64748B]', 'border-[#F1F2F4]', 'font-medium');
      btn.classList.add('bg-[#3B82F6]', 'text-white', 'border-[#3B82F6]', 'font-semibold');
    } else {
      btn.classList.remove('bg-[#3B82F6]', 'text-white', 'border-[#3B82F6]', 'font-semibold');
      btn.classList.add('bg-white', 'text-[#64748B]', 'border-[#F1F2F4]', 'font-medium');
    }
  }

  showJobs();
}

document.getElementById('all-tab').addEventListener('click', () => changeTab('all'));
document.getElementById('interview-tab').addEventListener('click', () => changeTab('interview'));
document.getElementById('rejected-tab').addEventListener('click', () => changeTab('rejected'));

jobsContainer.addEventListener('click', function (event) {
  const id = Number(event.target.dataset.id);
  const job = jobs.find(job => job.id === id);

  if (event.target.classList.contains('interview-btn')) {
    job.status = 'Interview';
  } else if (event.target.classList.contains('rejected-btn')) {
    job.status = 'Rejected';
  } else if (event.target.classList.contains('delete-btn')) {
    jobs = jobs.filter(job => job.id !== id);
  } else {
    return;
  }

  showJobs();
  updateCount();
});

showJobs();
updateCount();
