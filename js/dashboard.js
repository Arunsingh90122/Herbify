document.addEventListener('DOMContentLoaded', function() {
    // Sidebar toggle for mobile
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mainContent = document.querySelector('.flex-1');
    
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        // Add overlay when sidebar is active on mobile
        if (sidebar.classList.contains('active')) {
            createOverlay();
        } else {
            removeOverlay();
        }
    });
    
    // Create overlay function
    function createOverlay() {
        const overlay = document.createElement('div');
        overlay.id = 'sidebarOverlay';
        overlay.className = 'fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden';
        overlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            removeOverlay();
        });
        document.body.appendChild(overlay);
    }
    
    // Remove overlay function
    function removeOverlay() {
        const overlay = document.getElementById('sidebarOverlay');
        if (overlay) {
            overlay.remove();
        }
    }
    
    // Section navigation
    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-section]');
    const sectionContents = document.querySelectorAll('.section-content');
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section
            const targetSection = this.getAttribute('data-section');
            
            // Hide all sections
            sectionContents.forEach(section => {
                section.classList.add('hidden');
                section.classList.remove('active');
            });
            
            // Show target section
            document.getElementById(targetSection).classList.remove('hidden');
            document.getElementById(targetSection).classList.add('active');
            
            // Update active link
            sidebarLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
            
            // Close sidebar on mobile after selection
            if (window.innerWidth < 768) {
                sidebar.classList.remove('active');
                removeOverlay();
            }
            
            // Load section-specific content if needed
            loadSectionContent(targetSection);
        });
    });
    
    // Load section-specific content
    function loadSectionContent(section) {
        // This would load additional JS or content for each section
        console.log(`Loading content for section: ${section}`);
        
        // For now, just update the page title
        document.title = `AyurBot Trace - ${section.charAt(0).toUpperCase() + section.slice(1)}`;
        
        // Load stats for dashboard
        if (section === 'dashboard') {
            loadDashboardStats();
        }
    }
    
    // Load dashboard statistics
    function loadDashboardStats() {
        // This would fetch real data from your API
        const collections = JSON.parse(localStorage.getItem('herbCollections') || '[]');
        const labTests = JSON.parse(localStorage.getItem('labTests') || '[]');
        const batches = JSON.parse(localStorage.getItem('batches') || '[]');
        const traces = JSON.parse(localStorage.getItem('traces') || '[]');
        
        // Update stats
        document.getElementById('statsCollections').textContent = collections.length;
        document.getElementById('statsTests').textContent = labTests.length;
        document.getElementById('statsBatches').textContent = batches.length;
        document.getElementById('statsTraces').textContent = traces.length;
        
        // Update recent collections
        updateRecentCollections(collections);
        
        // Update recent lab tests
        updateRecentLabTests(labTests);
    }
    
    // Update recent collections list
    function updateRecentCollections(collections) {
        const recentCollectionsEl = document.getElementById('recentCollections');
        
        if (collections.length === 0) {
            recentCollectionsEl.innerHTML = '<p class="text-gray-500 text-center py-4">No recent collections</p>';
            return;
        }
        
        const recent = collections.slice(0, 5);
        let html = '';
        
        recent.forEach(collection => {
            html += `
                <div class="border-b border-gray-100 py-3 last:border-b-0">
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="font-medium">${collection.species}</p>
                            <p class="text-sm text-gray-500">${collection.collectorName} • ${new Date(collection.collectionDate).toLocaleDateString()}</p>
                        </div>
                        <span class="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">${collection.quantity} kg</span>
                    </div>
                </div>
            `;
        });
        
        recentCollectionsEl.innerHTML = html;
    }
    
    // Update recent lab tests list
    function updateRecentLabTests(tests) {
        const recentLabTestsEl = document.getElementById('recentLabTests');
        
        if (tests.length === 0) {
            recentLabTestsEl.innerHTML = '<p class="text-gray-500 text-center py-4">No recent lab tests</p>';
            return;
        }
        
        const recent = tests.slice(0, 5);
        let html = '';
        
        recent.forEach(test => {
            html += `
                <div class="border-b border-gray-100 py-3 last:border-b-0">
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="font-medium">${test.testType}</p>
                            <p class="text-sm text-gray-500">${test.labName} • ${new Date(test.dateTested).toLocaleDateString()}</p>
                        </div>
                        <span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">${test.sampleId}</span>
                    </div>
                </div>
            `;
        });
        
        recentLabTestsEl.innerHTML = html;
    }
    
    // Initialize dashboard
    loadDashboardStats();
});