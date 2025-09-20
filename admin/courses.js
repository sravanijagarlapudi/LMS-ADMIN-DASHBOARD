// Course Management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Pagination functionality
    initializePagination();
    
    // Course actions functionality
    initializeCourseActions();
    
    // Filter and sort functionality
    initializeFilters();
    
    // Search functionality
    initializeSearch();
});

// Pagination Functions
function initializePagination() {
    const pageButtons = document.querySelectorAll('.page-btn');
    const coursesGrid = document.querySelector('.courses-grid');
    const courseCards = document.querySelectorAll('.course-card');
    
    // Items per page
    const itemsPerPage = 6;
    let currentPage = 1;
    const totalPages = Math.ceil(courseCards.length / itemsPerPage);
    
    // Update pagination buttons
    updatePaginationButtons(totalPages);
    
    // Show initial page
    showPage(currentPage);
    
    // Add click events to pagination buttons
    pageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            
            if (buttonText === '«') {
                if (currentPage > 1) {
                    currentPage--;
                    updatePagination();
                }
            } else if (buttonText === '»') {
                if (currentPage < totalPages) {
                    currentPage++;
                    updatePagination();
                }
            } else if (!isNaN(buttonText)) {
                currentPage = parseInt(buttonText);
                updatePagination();
            }
        });
    });
    
    function updatePagination() {
        showPage(currentPage);
        updateActiveButton(currentPage);
    }
    
    function showPage(page) {
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        
        courseCards.forEach((card, index) => {
            if (index >= startIndex && index < endIndex) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    function updateActiveButton(activePage) {
        pageButtons.forEach(button => {
            button.classList.remove('active');
            if (button.textContent.trim() == activePage) {
                button.classList.add('active');
            }
        });
    }
    
    function updatePaginationButtons(totalPages) {
        const pagination = document.querySelector('.pagination');
        pagination.innerHTML = `
            <button class="page-btn">«</button>
            ${Array.from({length: totalPages}, (_, i) => 
                `<button class="page-btn ${i === 0 ? 'active' : ''}">${i + 1}</button>`
            ).join('')}
            <button class="page-btn">»</button>
        `;
        
        // Re-attach event listeners
        const newButtons = pagination.querySelectorAll('.page-btn');
        newButtons.forEach(button => {
            button.addEventListener('click', function() {
                const buttonText = this.textContent.trim();
                
                if (buttonText === '«') {
                    if (currentPage > 1) {
                        currentPage--;
                        updatePagination();
                    }
                } else if (buttonText === '»') {
                    if (currentPage < totalPages) {
                        currentPage++;
                        updatePagination();
                    }
                } else if (!isNaN(buttonText)) {
                    currentPage = parseInt(buttonText);
                    updatePagination();
                }
            });
        });
    }
}

// Course Actions Functions
function initializeCourseActions() {
    // Edit button functionality
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const courseCard = this.closest('.course-card');
            const courseName = courseCard.querySelector('h3').textContent;
            alert(`Edit functionality for "${courseName}" would open here.`);
            // Replace with actual edit functionality
            // window.location.href = `edit-course.html?course=${encodeURIComponent(courseName)}`;
        });
    });
    
    // View button functionality
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const courseCard = this.closest('.course-card');
            const courseName = courseCard.querySelector('h3').textContent;
            alert(`View functionality for "${courseName}" would open here.`);
            // Replace with actual view functionality
            // window.location.href = `view-course.html?course=${encodeURIComponent(courseName)}`;
        });
    });
    
    // Delete button functionality
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const courseCard = this.closest('.course-card');
            const courseName = courseCard.querySelector('h3').textContent;
            
            if (confirm(`Are you sure you want to delete "${courseName}"?`)) {
                // Add delete animation
                courseCard.style.animation = 'slideOutRight 0.5s ease-in';
                setTimeout(() => {
                    courseCard.remove();
                    // Reinitialize pagination after deletion
                    initializePagination();
                }, 500);
            }
        });
    });
    
    // Add new course button
    const addButton = document.querySelector('.add-course-btn');
    if (addButton) {
        addButton.addEventListener('click', function() {
            alert('Add new course functionality would open here.');
            // Replace with actual add functionality
            // window.location.href = 'add-course.html';
        });
    }
}

// Filter and Sort Functions
function initializeFilters() {
    const filterSelect = document.querySelector('.filter-select');
    const sortSelect = document.querySelector('.sort-select');
    
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            const filterValue = this.value;
            filterCourses(filterValue);
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortValue = this.value;
            sortCourses(sortValue);
        });
    }
    
    function filterCourses(filterValue) {
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            const badge = card.querySelector('.course-badge');
            const badgeText = badge ? badge.textContent.toLowerCase() : '';
            
            if (filterValue === 'All Categories' || 
                filterValue.toLowerCase() === badgeText) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Reinitialize pagination after filtering
        initializePagination();
    }
    
    function sortCourses(sortValue) {
        const coursesGrid = document.querySelector('.courses-grid');
        const courseCards = Array.from(document.querySelectorAll('.course-card'));
        
        courseCards.sort((a, b) => {
            switch(sortValue) {
                case 'Sort by Name':
                    const nameA = a.querySelector('h3').textContent;
                    const nameB = b.querySelector('h3').textContent;
                    return nameA.localeCompare(nameB);
                
                case 'Sort by Students':
                    const studentsA = parseInt(a.querySelector('.banner-stats span').textContent.match(/\d+/)[0]);
                    const studentsB = parseInt(b.querySelector('.banner-stats span').textContent.match(/\d+/)[0]);
                    return studentsB - studentsA;
                
                case 'Sort by Rating':
                    const ratingA = parseFloat(a.querySelector('.banner-stats span:last-child').textContent.match(/\d\.\d/)[0]);
                    const ratingB = parseFloat(b.querySelector('.banner-stats span:last-child').textContent.match(/\d\.\d/)[0]);
                    return ratingB - ratingA;
                
                default:
                    return 0;
            }
        });
        
        // Re-append sorted cards
        courseCards.forEach(card => coursesGrid.appendChild(card));
        
        // Reinitialize pagination after sorting
        initializePagination();
    }
}

// Search Functions
function initializeSearch() {
    const searchInput = document.querySelector('input[type="search"]');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchCourses(searchTerm);
        });
    }
    
    function searchCourses(searchTerm) {
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            const courseName = card.querySelector('h3').textContent.toLowerCase();
            const courseDescription = card.querySelector('.course-info p').textContent.toLowerCase();
            
            if (courseName.includes(searchTerm) || courseDescription.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Reinitialize pagination after search
        initializePagination();
    }
}

// Animation CSS (add to your CSS file)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        0% {
            transform: translateX(0);
            opacity: 1;
        }
        100% {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .course-card {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);