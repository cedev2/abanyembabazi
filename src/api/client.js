const BASE_URL = 'http://localhost/ABANYEMBABAZI/backend/api.php?path=';
const UPLOAD_URL = 'http://localhost/ABANYEMBABAZI/backend/upload.php';
const SITE_ROOT = 'http://localhost/ABANYEMBABAZI/public/';

const TABLE_MAP = {
    'projects': 'Project',
    'staff': 'Staff',
    'testimonials': 'Testimonial',
    'events': 'Event',
    'blog': 'BlogPost',
    'volunteers': 'VolunteerApplication',
    'applications': 'PartnerApplication',
    'donations': 'Donation',
    'settings': 'SiteSettings'
};

export const apiClient = {
    getImageUrl: (url) => {
        try {
            if (!url) return '';
            if (typeof url !== 'string') return '';
            if (url.startsWith('http')) return url;
            
            // Remove leading slash if it exists
            const path = url.startsWith('/') ? url.slice(1) : url;
            
            // Ensure path starts with uploads/ (this is where our files go)
            if (path.startsWith('uploads/')) {
                return `${SITE_ROOT}${path}`;
            }
            
            return url;
        } catch (e) {
            console.error("URL resolution failed", e);
            return '';
        }
    },

    fetch: async (endpoint, options = {}) => {
        try {
            const url = `${BASE_URL}${endpoint}`;
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
            });

            const data = await response.json();
            
            if (!response.ok) {
                const errorMsg = data.message || data.error || response.statusText;
                throw new Error(errorMsg);
            }
            
            return data;
        } catch (error) {
            console.error('API Fetch Error:', error);
            throw error;
        }
    },

    entities: (entityName) => {
        const tableName = TABLE_MAP[entityName] || entityName;
        return {
            list: (params = {}) => {
                let query = `/${tableName}`;
                const queryParams = new URLSearchParams();
                if (params.sort) queryParams.append('sort', params.sort);
                if (params.limit) queryParams.append('limit', params.limit);
                const queryString = queryParams.toString();
                return apiClient.fetch(queryString ? `${query}&${queryString}` : query);
            },
            get: (id) => apiClient.fetch(`/${tableName}/${id}`),
            create: (data) => apiClient.fetch(`/${tableName}`, { method: 'POST', body: JSON.stringify(data) }),
            update: (id, data) => apiClient.fetch(`/${tableName}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
            delete: (id) => apiClient.fetch(`/${tableName}/${id}`, { method: 'DELETE' }),
        };
    },

    settings: {
        get: () => apiClient.fetch('/SiteSettings').then(d => (d && d.length > 0 ? d[0] : null)),
    },

    uploadPhoto: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await fetch(UPLOAD_URL, { method: 'POST', body: formData });
        if (!response.ok) throw new Error(`Upload failed: ${response.statusText}`);
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        return data.url;
    },
    
    projects: {
        getAll: (limit) => apiClient.entities('projects').list({ sort: '-created_at', limit }),
        getOne: (id) => apiClient.entities('projects').get(id),
    },

    staff: {
        getAll: () => apiClient.entities('staff').list({ sort: 'display_order' }),
    },

    testimonials: {
        getAll: () => apiClient.entities('testimonials').list(),
    },

    events: {
        getAll: () => apiClient.entities('events').list({ sort: '-date' }),
    },

    blog: {
        getAll: () => apiClient.entities('blog').list({ sort: '-created_at' }),
    },
    
    volunteers: {
        submit: (data) => apiClient.entities('volunteers').create(data),
    },

    applications: {
        submit: (data) => apiClient.entities('applications').create(data),
    }
};

export default apiClient;
