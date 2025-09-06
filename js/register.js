// Toggle Forms with enhanced animations
function showSignup() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  
  loginForm.classList.remove("active");
  setTimeout(() => {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    setTimeout(() => {
      signupForm.classList.add("active");
    }, 50);
  }, 300);
}

function showLogin() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  
  signupForm.classList.remove("active");
  setTimeout(() => {
    signupForm.style.display = "none";
    loginForm.style.display = "block";
    setTimeout(() => {
      loginForm.classList.add("active");
    }, 50);
  }, 300);
}

// Password Toggle with icon change
function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}

// Form validation and submission
document.addEventListener("DOMContentLoaded", function() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  
  if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      // Add your login logic here
      simulateSubmit(this.querySelector(".btn"));
    });
  }
  
  if (signupForm) {
    signupForm.addEventListener("submit", function(e) {
      e.preventDefault();
      // Add your signup logic here
      simulateSubmit(this.querySelector(".btn"));
    });
  }
  
  // Add input animations
  const inputs = document.querySelectorAll("input");
  inputs.forEach(input => {
    // Check if input has value on page load (for browser autofill)
    if (input.value) {
      input.classList.add("has-value");
    }
    
    input.addEventListener("focus", function() {
      this.parentElement.classList.add("focused");
    });
    
    input.addEventListener("blur", function() {
      this.parentElement.classList.remove("focused");
      if (this.value) {
        this.classList.add("has-value");
      } else {
        this.classList.remove("has-value");
      }
    });
  });
});

// Simulate form submission with loading animation
function simulateSubmit(btn) {
  const originalText = btn.querySelector("span").textContent;
  const btnAnimation = btn.querySelector(".btn-animation");
  
  btn.querySelector("span").textContent = "Processing...";
  btn.style.pointerEvents = "none";
  btnAnimation.style.width = "40px";
  btnAnimation.style.height = "40px";
  
  setTimeout(() => {
    btn.querySelector("span").textContent = originalText;
    btn.style.pointerEvents = "auto";
    btnAnimation.style.width = "0";
    btnAnimation.style.height = "0";
    
    // Show success message (in a real app, this would be based on actual success)
    showNotification("Success! Redirecting...");
  }, 1500);
}

// Show notification
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: var(--primary);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 1000;
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.transform = "translateY(0)";
    notification.style.opacity = "1";
  }, 10);
  
  setTimeout(() => {
    notification.style.transform = "translateY(100px)";
    notification.style.opacity = "0";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}