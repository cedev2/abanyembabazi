const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || 'http://localhost/ABANYEMBABAZI';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || `${API_ORIGIN}/backend/api.php?path=`;
const UPLOAD_URL = import.meta.env.VITE_UPLOAD_URL || `${API_ORIGIN}/backend/upload.php`;
const SITE_ROOT = import.meta.env.VITE_SITE_ROOT || `${API_ORIGIN}/public/`;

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

const getAuthToken = () => {
    try {
        const isDevPortal = typeof window !== 'undefined' && window.location.pathname.startsWith('/dev');
        return localStorage.getItem(isDevPortal ? 'dev_token' : 'admin_token');
    } catch {
        return null;
    }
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
            const token = getAuthToken();
            const response = await fetch(url, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { 'X-Auth-Token': token } : {}),
                    ...options.headers,
                },
            });

            const data = await response.json().catch(() => ({}));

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

    auth: {
        login: async (email, password) => {
            const data = await apiClient.fetch('/Auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });
            localStorage.setItem('admin_token', data.token);
            localStorage.setItem('admin_auth', 'true');
            localStorage.setItem('admin_user', JSON.stringify(data.user));
            return data.user;
        },
        devLogin: async (username, password) => {
            const data = await apiClient.fetch('/Auth/dev-login', {
                method: 'POST',
                body: JSON.stringify({ username, password }),
            });
            localStorage.setItem('dev_token', data.token);
            localStorage.setItem('dev_auth', 'true');
            return data;
        },
        changePassword: (current, newPassword) =>
            apiClient.fetch('/Auth/change-password', {
                method: 'POST',
                body: JSON.stringify({ current, new: newPassword }),
            }),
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
        const token = getAuthToken();
        const response = await fetch(UPLOAD_URL, {
            method: 'POST',
            body: formData,
            headers: token ? { 'X-Auth-Token': token } : {},
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || data.message || response.statusText);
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
