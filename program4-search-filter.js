const developers = [
    {
        id: 1,
        name: 'Sam Altman',
        role: 'CEO, OpenAI',
        bio: 'Leading the creation of safe and beneficial artificial general intelligence.',
        tags: ['ChatGPT', 'GPT-4', 'AGI'],
        initials: 'SA'
    },
    {
        id: 2,
        name: 'Demis Hassabis',
        role: 'CEO, Google DeepMind',
        bio: 'Solving intelligence to accelerate scientific discovery for everyone.',
        tags: ['AlphaGo', 'Gemini', 'AlphaFold'],
        initials: 'DH'
    },
    {
        id: 3,
        name: 'Yann LeCun',
        role: 'Chief AI Scientist, Meta',
        bio: 'Pioneer of convolutional neural networks and advocate for open-source AI.',
        tags: ['CNN', 'PyTorch', 'OpenSource'],
        initials: 'YL'
    },
    {
        id: 4,
        name: 'Dario Amodei',
        role: 'CEO, Anthropic',
        bio: 'Building reliable, beneficial, and steerable large language models.',
        tags: ['Claude', 'Alignment', 'Safety'],
        initials: 'DA'
    },
    {
        id: 5,
        name: 'Ilya Sutskever',
        role: 'Co-Founder, SSI',
        bio: 'Pioneered deep learning breakthroughs and leading safe superintelligence.',
        tags: ['Transformers', 'DeepLearning', 'Superalignment'],
        initials: 'IS'
    },
    {
        id: 6,
        name: 'Andrew Ng',
        role: 'Founder, DeepLearning.AI',
        bio: 'Democratizing AI education to empower millions of global developers.',
        tags: ['Coursera', 'MachineLearning', 'Education'],
        initials: 'AN'
    }
];

const grid = document.getElementById('developer-grid');
const searchInput = document.getElementById('search-input');
const noResults = document.getElementById('no-results');

function init() {
    developers.forEach(dev => {
        const card = document.createElement('div');
        card.className = 'dev-card';
        card.dataset.id = dev.id;

        const header = document.createElement('div');
        header.className = 'dev-header';

        const avatar = document.createElement('div');
        avatar.className = 'dev-avatar';
        avatar.textContent = dev.initials;

        const info = document.createElement('div');
        info.className = 'dev-info';

        const name = document.createElement('h3');
        name.className = 'dev-name';
        name.textContent = dev.name;

        const role = document.createElement('span');
        role.className = 'dev-role';
        role.textContent = dev.role;

        info.appendChild(name);
        info.appendChild(role);
        header.appendChild(avatar);
        header.appendChild(info);

        const bio = document.createElement('p');
        bio.className = 'dev-bio';
        bio.textContent = dev.bio;

        const tagsContainer = document.createElement('div');
        tagsContainer.className = 'dev-tags';

        dev.tags.forEach(tag => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'dev-tag';
            tagSpan.textContent = tag;
            tagsContainer.appendChild(tagSpan);
        });

        card.appendChild(header);
        card.appendChild(bio);
        card.appendChild(tagsContainer);
        grid.appendChild(card);
    });
}

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    
    const matchedDevs = developers.filter(dev => {
        return dev.name.toLowerCase().includes(query) ||
               dev.role.toLowerCase().includes(query) ||
               dev.tags.some(tag => tag.toLowerCase().includes(query));
    });

    const matchedIds = new Set(matchedDevs.map(dev => dev.id));

    const cards = grid.querySelectorAll('.dev-card');
    cards.forEach(card => {
        const id = parseInt(card.dataset.id, 10);
        if (matchedIds.has(id)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });

    if (matchedDevs.length === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
});

init();
