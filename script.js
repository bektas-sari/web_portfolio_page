// script.js

// Data
const projects = [
    {
        title: 'Project One',
        description: 'A responsive web app built with React and Bootstrap.',
        tech: ['React', 'Bootstrap', 'JavaScript'],
        image: 'https://picsum.photos/300/200?image=3',
        live: 'https://example.com/live1',
        github: 'https://github.com/project1'
    },
    {
        title: 'Project Two',
        description: 'AI-powered chat application using Node.js.',
        tech: ['Node.js', 'AI', 'WebSockets'],
        image: 'https://picsum.photos/300/200?image=4',
        live: 'https://example.com/live2',
        github: 'https://github.com/project2'
    },
    {
        title: 'Project Three',
        description: 'E-commerce site with payment integration.',
        tech: ['Vue', 'Stripe', 'CSS'],
        image: 'https://picsum.photos/300/200?image=5',
        live: 'https://example.com/live3',
        github: 'https://github.com/project3'
    },
    {
        title: 'Project Four',
        description: 'Portfolio website generator.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        image: 'https://picsum.photos/300/200?image=6',
        live: 'https://example.com/live4',
        github: 'https://github.com/project4'
    },
    {
        title: 'Project Five',
        description: 'Machine learning dashboard.',
        tech: ['Python', 'Dash', 'ML'],
        image: 'https://picsum.photos/300/200?image=7',
        live: 'https://example.com/live5',
        github: 'https://github.com/project5'
    },
    {
        title: 'Project Six',
        description: 'Mobile app prototype with Figma.',
        tech: ['Figma', 'UI/UX', 'Prototyping'],
        image: 'https://picsum.photos/300/200?image=8',
        live: 'https://example.com/live6',
        github: 'https://github.com/project6'
    }
];

const posts = [
    {
        title: 'Getting Started with JavaScript',
        slug: 'getting-started-with-javascript',
        date: '2025-01-15',
        tags: ['javascript', 'frontend'],
        coverImage: 'https://picsum.photos/300/200?image=9',
        excerpt: 'JavaScript is the backbone of modern web development. In this post, we explore the basics and best practices.',
        contentHTML: '<h3>Introduction</h3><p>JavaScript powers interactive web pages.</p><ul><li>Variables</li><li>Functions</li><li>Events</li></ul><pre><code>console.log("Hello World");</code></pre><p>Over 500 words of detailed content...</p>'
    },
    {
        title: 'AI in Frontend Development',
        slug: 'ai-in-frontend-development',
        date: '2025-02-10',
        tags: ['ai', 'frontend'],
        coverImage: 'https://picsum.photos/300/200?image=10',
        excerpt: 'How AI is revolutionizing the way we build user interfaces.',
        contentHTML: '<h3>AI Tools</h3><p>From code generation to design suggestions.</p><p>Detailed explanation with examples...</p>'
    },
    {
        title: 'Boosting Productivity as a Developer',
        slug: 'boosting-productivity-as-developer',
        date: '2025-03-05',
        tags: ['productivity'],
        coverImage: 'https://picsum.photos/300/200?image=11',
        excerpt: 'Tips and tools to enhance your daily workflow.',
        contentHTML: '<h3>Tools</h3><ul><li>VS Code</li><li>Git</li></ul><p>Strategies for efficient coding...</p>'
    },
    {
        title: 'Advanced JavaScript Patterns',
        slug: 'advanced-javascript-patterns',
        date: '2025-04-20',
        tags: ['javascript', 'frontend'],
        coverImage: 'https://picsum.photos/300/200?image=12',
        excerpt: 'Explore design patterns like Singleton and Observer.',
        contentHTML: '<h3>Patterns</h3><p>Code examples and use cases...</p>'
    },
    {
        title: 'The Future of AI',
        slug: 'the-future-of-ai',
        date: '2025-05-15',
        tags: ['ai'],
        coverImage: 'https://picsum.photos/300/200?image=13',
        excerpt: 'Predictions and trends in artificial intelligence.',
        contentHTML: '<h3>Trends</h3><p>Ethics, applications, and more...</p>'
    },
    {
        title: 'Mastering CSS Grid',
        slug: 'mastering-css-grid',
        date: '2025-06-10',
        tags: ['frontend'],
        coverImage: 'https://picsum.photos/300/200?image=14',
        excerpt: 'A deep dive into CSS Grid for responsive layouts.',
        contentHTML: '<h3>Grid Basics</h3><p>Examples and tutorials...</p>'
    },
    {
        title: 'Productivity Hacks for 2025',
        slug: 'productivity-hacks-2025',
        date: '2025-07-05',
        tags: ['productivity'],
        coverImage: 'https://picsum.photos/300/200?image=15',
        excerpt: 'New tools and techniques for developers.',
        contentHTML: '<h3>Hacks</h3><ul><li>Automation</li><li>Time management</li></ul>'
    },
    {
        title: 'JavaScript ES2025 Features',
        slug: 'javascript-es2025-features',
        date: '2025-08-01',
        tags: ['javascript'],
        coverImage: 'https://picsum.photos/300/200?image=16',
        excerpt: 'Upcoming features in the next ECMAScript version.',
        contentHTML: '<h3>New Features</h3><p>Syntax changes and improvements...</p>'
    },
    {
        title: 'AI Ethics in Tech',
        slug: 'ai-ethics-in-tech',
        date: '2025-08-15',
        tags: ['ai', 'productivity'],
        coverImage: 'https://picsum.photos/300/200?image=17',
        excerpt: 'Discussing the ethical implications of AI.',
        contentHTML: '<h3>Ethics</h3><p>Case studies and guidelines...</p>'
    }
];

// Sort posts by date descending
posts.sort((a, b) => new Date(b.date) - new Date(a.date));

// Unique tags
const uniqueTags = [...new Set(posts.flatMap(post => post.tags))];

// Pagination config
const pageSize = 6;
let currentPage = 1;
let filteredPosts = posts;
let selectedTags = [];
let searchQuery = '';

// Debounce function
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
    };
}

// Filter posts
function filterPosts() {
    filteredPosts = posts.filter(post => {
        const matchesSearch = (post.title.toLowerCase().includes(searchQuery) || post.excerpt.toLowerCase().includes(searchQuery));
        const matchesTags = selectedTags.length === 0 || selectedTags.every(tag => post.tags.includes(tag));
        return matchesSearch && matchesTags;
    });
    currentPage = 1;
    renderBlog();
    renderPagination();
}

// Render tag chips
function renderTags() {
    const tagContainer = $('#tag-filters');
    tagContainer.empty();
    uniqueTags.forEach(tag => {
        const chip = $(`<span class="tag-chip">${tag}</span>`);
        chip.on('click', () => {
            chip.toggleClass('active');
            selectedTags = $('.tag-chip.active').map((_, el) => $(el).text()).get();
            filterPosts();
        });
        tagContainer.append(chip);
    });
}

// Render blog cards
function renderBlog() {
    const container = $('#blog-container');
    container.empty();
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    filteredPosts.slice(start, end).forEach(post => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${post.coverImage}" class="card-img-top" alt="Cover image for ${post.title}" loading="lazy" decoding="async">
                    <div class="card-body">
                        <h5 class="card-title">${post.title}</h5>
                        <p class="card-text text-muted small">${post.date}</p>
                        <div class="mb-2">${post.tags.map(tag => `<span class="badge bg-secondary me-1">${tag}</span>`).join('')}</div>
                        <p class="card-text">${post.excerpt}</p>
                        <a href="#" class="btn btn-outline-primary read-more" data-slug="${post.slug}">Read more</a>
                    </div>
                </div>
            </div>
        `;
        container.append(card);
    });

    // Attach click handlers
    $('.read-more').on('click', function(e) {
        e.preventDefault();
        const slug = $(this).data('slug');
        openPost(slug);
    });
}

// Render pagination
function renderPagination() {
    const pagination = $('#blog-pagination');
    pagination.empty();
    const totalPages = Math.ceil(filteredPosts.length / pageSize);
    for (let i = 1; i <= totalPages; i++) {
        const pageItem = `<li class="page-item ${i === currentPage ? 'active' : ''}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`;
        pagination.append(pageItem);
    }

    // Attach handlers
    $('.page-link').on('click', function(e) {
        e.preventDefault();
        currentPage = parseInt($(this).data('page'));
        renderBlog();
        renderPagination();
    });
}

// Open post modal and update hash
function openPost(slug) {
    const post = posts.find(p => p.slug === slug);
    if (post) {
        $('#post-modal-label').text(post.title);
        $('#post-modal-body').html(`
            <img src="${post.coverImage}" class="img-fluid mb-3" alt="Cover for ${post.title}">
            <p class="text-muted">${post.date} | ${post.tags.map(tag => `<span class="badge bg-secondary me-1">${tag}</span>`).join('')}</p>
            ${post.contentHTML}
        `);

        // Inject JSON-LD
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "datePublished": post.date,
            "image": post.coverImage,
            "author": {
                "@type": "Person",
                "name": "Your Name"
            }
        });
        document.head.appendChild(script);

        const modal = new bootstrap.Modal($('#post-modal'));
        modal.show();

        // Update hash
        window.location.hash = `post/${slug}`;

        // Remove JSON-LD on close
        $('#post-modal').on('hidden.bs.modal', () => {
            script.remove();
            if (window.location.hash === `#post/${slug}`) {
                history.pushState("", document.title, window.location.pathname + window.location.search);
            }
        });
    }
}

// Render projects
function renderProjects() {
    const container = $('#projects-container');
    projects.forEach(project => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${project.image}" class="card-img-top" alt="Screenshot of ${project.title}" loading="lazy" decoding="async">
                    <div class="card-body">
                        <h5 class="card-title">${project.title}</h5>
                        <p class="card-text">${project.description}</p>
                        <div class="mb-2">${project.tech.map(tech => `<span class="badge bg-primary me-1">${tech}</span>`).join('')}</div>
                        <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary me-2">Live</a>
                        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary">GitHub</a>
                    </div>
                </div>
            </div>
        `;
        container.append(card);
    });
}

// Handle hash change
function handleHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#post/')) {
        const slug = hash.substring(6);
        openPost(slug);
    }
}

// Smooth scroll
$('a[href^="#"]').on('click', function(e) {
    if (this.hash !== '' && !this.hash.startsWith('#post/')) {
        e.preventDefault();
        const target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 800);
        }
    }
});

// Back to top
const backToTop = $('#back-to-top');
$(window).on('scroll', () => {
    if ($(window).scrollTop() > 300) {
        backToTop.removeClass('d-none');
    } else {
        backToTop.addClass('d-none');
    }
});
backToTop.on('click', () => {
    $('html, body').animate({ scrollTop: 0 }, 800);
});

// Form handling
$('#contact-form').on('submit', function(e) {
    e.preventDefault();
    if (this.checkValidity()) {
        // Simulate submit
        alert('Message sent successfully! (Simulated)');
        this.reset();
        // Integrate email API here, e.g., using fetch to a backend or service like Formspree
    } else {
        e.stopPropagation();
    }
    $(this).addClass('was-validated');
});

// Search debounce
$('#blog-search').on('input', debounce(function() {
    searchQuery = $(this).val().toLowerCase();
    filterPosts();
}, 300));

// Init
$(document).ready(() => {
    renderProjects();
    renderTags();
    renderBlog();
    renderPagination();
    handleHash();

    // Site-wide JSON-LD
    const siteScript = document.createElement('script');
    siteScript.type = 'application/ld+json';
    siteScript.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "My Personal Blog",
        "url": "https://yourusername.github.io/",
        "author": {
            "@type": "Person",
            "name": "Your Name"
        }
    });
    document.head.appendChild(siteScript);

    // Scrollspy
    const scrollSpy = new bootstrap.ScrollSpy(document.body, {
        target: '#navbar',
        offset: 70
    });
});

// Handle popstate for back/forward
$(window).on('popstate', handleHash);