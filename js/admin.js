/* ═══════════════════════════════════════════════════════════════════════════
   WORLD'S BEST PORTFOLIO - ADMIN DASHBOARD SCRIPTS
   Beautiful and functional admin interface
   ═══════════════════════════════════════════════════════════════════════════ */

// Admin action password
const ADMIN_ACTION_PASSWORD = 'code-2013';

// Session check - redirect to login if not authenticated
(function checkAuth() {
    const currentPage = window.location.pathname.split('/').pop();
    const isLoginPage = currentPage === 'index.html' || currentPage === '';
    const isLoggedIn = sessionStorage.getItem('admin_logged_in') === 'true';
    
    if (!isLoginPage && !isLoggedIn) {
        window.location.href = 'index.html';
    }
})();

// Create password confirmation modal
function createPasswordModal() {
    if (document.getElementById('password-confirm-modal')) return;
    
    const modal = document.createElement('div');
    modal.id = 'password-confirm-modal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal" style="max-width: 400px;">
            <div class="modal-header">
                <h2><span>🔐</span> Confirm Password</h2>
                <button class="modal-close" onclick="closePasswordModal()">&times;</button>
            </div>
            <div style="padding: 10px 0;">
                <p style="color: var(--text-secondary); margin-bottom: 20px;">Enter admin action password to save changes:</p>
                <div class="form-group" style="margin-bottom: 0;">
                    <input type="password" id="action-password" placeholder="Enter password" style="text-align: center; font-size: 1.1rem; letter-spacing: 2px;">
                </div>
                <p id="password-error" style="color: #ef4444; font-size: 0.85rem; margin-top: 10px; display: none;">Incorrect password. Please try again.</p>
            </div>
            <div class="form-actions" style="justify-content: center; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="closePasswordModal()">Cancel</button>
                <button type="button" class="btn btn-primary" onclick="verifyActionPassword()">
                    🔓 Confirm & Save
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    // Add enter key listener
    document.getElementById('action-password').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            verifyActionPassword();
        }
    });
}

// Pending action callback
let pendingActionCallback = null;

// Request password confirmation before action
function confirmPassword(callback) {
    createPasswordModal();
    pendingActionCallback = callback;
    document.getElementById('password-confirm-modal').classList.add('active');
    document.getElementById('action-password').value = '';
    document.getElementById('password-error').style.display = 'none';
    document.getElementById('action-password').focus();
    document.body.style.overflow = 'hidden';
}

// Verify the action password
function verifyActionPassword() {
    const password = document.getElementById('action-password').value;
    
    if (password === ADMIN_ACTION_PASSWORD) {
        closePasswordModal();
        if (pendingActionCallback) {
            pendingActionCallback();
            pendingActionCallback = null;
        }
    } else {
        document.getElementById('password-error').style.display = 'block';
        document.getElementById('action-password').value = '';
        document.getElementById('action-password').focus();
        
        // Shake animation
        const modal = document.querySelector('#password-confirm-modal .modal');
        modal.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            modal.style.animation = '';
        }, 500);
    }
}

// Close password modal
function closePasswordModal() {
    const modal = document.getElementById('password-confirm-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        pendingActionCallback = null;
    }
}

// Add shake animation style
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) scale(1); }
        20% { transform: translateX(-10px) scale(1); }
        40% { transform: translateX(10px) scale(1); }
        60% { transform: translateX(-10px) scale(1); }
        80% { transform: translateX(10px) scale(1); }
    }
`;
document.head.appendChild(shakeStyle);

// Global helper functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.info}</div>
        <div class="toast-content">
            <h4>${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
            <p>${message}</p>
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastSlide 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Format date helper
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Apply theme to admin pages
function applyAdminTheme() {
    const theme = localStorage.getItem('portfolio_theme') || 'default';
    document.documentElement.setAttribute('data-theme', theme);
}

// Mobile sidebar toggle
document.addEventListener('DOMContentLoaded', () => {
    // Apply theme
    applyAdminTheme();
    
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('admin-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            if (sidebarOverlay) {
                sidebarOverlay.classList.toggle('active');
            }
        });
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        });
    }

    // Close modals on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(modal => {
                modal.classList.remove('active');
            });
            document.body.style.overflow = '';
            
            // Also close mobile sidebar
            if (sidebar && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
                if (sidebarOverlay) sidebarOverlay.classList.remove('active');
            }
        }
    });

    // Close modal on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Update sidebar profile from data
    const profile = typeof PortfolioData !== 'undefined' ? PortfolioData.getProfile() : null;
    if (profile) {
        const avatarEl = document.querySelector('.sidebar-user-avatar');
        const nameEl = document.querySelector('.sidebar-user-info h4');
        if (avatarEl) avatarEl.src = profile.image;
        if (nameEl) nameEl.textContent = profile.name;
    }
});

// Protected save - wraps any save action with password confirmation
function protectedSave(saveFunction, successMessage = 'Changes saved successfully!') {
    confirmPassword(() => {
        try {
            saveFunction();
            showToast(successMessage, 'success');
        } catch (error) {
            showToast('Error saving changes: ' + error.message, 'error');
        }
    });
}

// Protected delete - wraps delete actions with confirmation and password
function protectedDelete(deleteFunction, itemName = 'item') {
    if (confirm(`Are you sure you want to delete this ${itemName}?`)) {
        confirmPassword(() => {
            try {
                deleteFunction();
                showToast(`${itemName.charAt(0).toUpperCase() + itemName.slice(1)} deleted successfully!`, 'success');
            } catch (error) {
                showToast('Error deleting: ' + error.message, 'error');
            }
        });
    }
}

// Admin object for backwards compatibility
const Admin = {
    openModal,
    closeModal,
    showToast,
    formatDate,
    confirmPassword,
    protectedSave,
    protectedDelete,
    
    loadProjects() {
        if (typeof loadProjects === 'function') {
            loadProjects();
        }
    },
    
    loadSkills() {
        if (typeof loadSkills === 'function') {
            loadSkills();
        }
    },
    
    loadMessages() {
        if (typeof loadMessages === 'function') {
            loadMessages();
        }
    },
    
    logout() {
        sessionStorage.removeItem('admin_logged_in');
        window.location.href = 'index.html';
    }
};

// Export
window.Admin = Admin;
window.openModal = openModal;
window.closeModal = closeModal;
window.showToast = showToast;
window.formatDate = formatDate;
window.confirmPassword = confirmPassword;
window.protectedSave = protectedSave;
window.protectedDelete = protectedDelete;
window.closePasswordModal = closePasswordModal;
window.verifyActionPassword = verifyActionPassword;
