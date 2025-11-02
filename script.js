// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  const lucide = window.lucide // Declare the lucide variable
  if (lucide) {
    lucide.createIcons()
  }

  // Initialize AOS (Animate On Scroll)
  const AOS = window.AOS // Declare the AOS variable
  if (AOS) {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    })
  }

  // Header Scroll Effect
  const header = document.getElementById("header")
  let lastScroll = 0

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }

    lastScroll = currentScroll
  })

  const mobileMenuBtn = document.getElementById("mobile-menu-btn")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuBtn && mobileMenu) {
    // Click handler for menu button
    mobileMenuBtn.addEventListener("click", (e) => {
      e.preventDefault()
      e.stopPropagation()

      // Toggle menu visibility by adding/removing 'active' class
      const isOpen = mobileMenu.classList.contains("active")

      if (isOpen) {
        // Close menu
        mobileMenu.classList.remove("active")
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-white"></i>'
      } else {
        // Open menu
        mobileMenu.classList.add("active")
        mobileMenuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6 text-white"></i>'
      }

      if (lucide) {
        lucide.createIcons()
      }
    })

    // Close menu when any link is clicked
    const mobileLinks = mobileMenu.querySelectorAll("a")
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active")
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-white"></i>'
        if (lucide) {
          lucide.createIcons()
        }
      })
    })

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove("active")
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6 text-white"></i>'
      }
    })
  }

  // Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Form Validation (for contact page)
  const contactForm = document.getElementById("contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form values
      const name = document.getElementById("name").value.trim()
      const email = document.getElementById("email").value.trim()
      const phone = document.getElementById("phone").value.trim()
      const message = document.getElementById("message").value.trim()

      // Simple validation
      if (!name || !email || !phone || !message) {
        showNotification("Please fill in all fields", "error")
        return
      }

      if (!isValidEmail(email)) {
        showNotification("Please enter a valid email address", "error")
        return
      }

      if (!isValidPhone(phone)) {
        showNotification("Please enter a valid phone number", "error")
        return
      }

      // Show success message
      showNotification("Thank you! We will contact you soon.", "success")
      contactForm.reset()
    })
  }

  // Booking Form Date Picker (prevent past dates)
  const dateInput = document.getElementById("booking-date")
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0]
    dateInput.setAttribute("min", today)
  }

  // Back to Top Button
  const backToTopBtn = document.createElement("button")
  backToTopBtn.innerHTML = '<i data-lucide="arrow-up" class="w-6 h-6"></i>'
  backToTopBtn.className =
    "fixed bottom-24 right-6 bg-primary hover:bg-green-600 text-white p-3 rounded-full shadow-2xl hidden md:flex items-center justify-center z-40 transition-all duration-300 hover:scale-110"
  backToTopBtn.id = "back-to-top"
  document.body.appendChild(backToTopBtn)
  if (lucide) {
    lucide.createIcons()
  }

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.display = "flex"
    } else {
      backToTopBtn.style.display = "none"
    }
  })

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
})

// Email Validation
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Phone Validation
function isValidPhone(phone) {
  const re = /^[\d\s\-+$$$$]+$/
  return re.test(phone) && phone.replace(/\D/g, "").length >= 10
}

// Notification System
function showNotification(message, type = "info") {
  // Remove existing notification
  const existingNotification = document.querySelector(".notification")
  if (existingNotification) {
    existingNotification.remove()
  }

  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification fixed top-24 right-4 z-50 px-6 py-4 rounded-lg shadow-2xl transform transition-all duration-300 ${
    type === "success" ? "bg-green-500" : type === "error" ? "bg-red-500" : "bg-blue-500"
  } text-white max-w-md`

  notification.innerHTML = `
        <div class="flex items-center space-x-3">
            <i data-lucide="${type === "success" ? "check-circle" : type === "error" ? "alert-circle" : "info"}" class="w-6 h-6"></i>
            <p class="font-semibold">${message}</p>
        </div>
    `

  document.body.appendChild(notification)
  const lucide = window.lucide // Declare the lucide variable
  if (lucide) {
    lucide.createIcons()
  }

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 10)

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => {
      notification.remove()
    }, 300)
  }, 5000)
}

// Gallery Lightbox (for gallery page)
const galleryImages = document.querySelectorAll(".gallery-item img")
if (galleryImages.length > 0) {
  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.src, img.alt)
    })
  })
}

function openLightbox(src, alt) {
  const lightbox = document.createElement("div")
  lightbox.className = "fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
  lightbox.innerHTML = `
        <button class="absolute top-4 right-4 text-white hover:text-primary transition-colors" onclick="this.parentElement.remove()">
            <i data-lucide="x" class="w-8 h-8"></i>
        </button>
        <img src="${src}" alt="${alt}" class="max-w-full max-h-full object-contain rounded-lg">
    `

  document.body.appendChild(lightbox)
  const lucide = window.lucide // Declare the lucide variable
  if (lucide) {
    lucide.createIcons()
  }

  // Close on click outside
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.remove()
    }
  })

  // Close on ESC key
  document.addEventListener("keydown", function escHandler(e) {
    if (e.key === "Escape") {
      lightbox.remove()
      document.removeEventListener("keydown", escHandler)
    }
  })
}

// Counter Animation (for stats)
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)

  const timer = setInterval(() => {
    start += increment
    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(start)
    }
  }, 16)
}

// Trigger counter animation when in viewport
const counters = document.querySelectorAll(".counter")
if (counters.length > 0) {
  const observerOptions = {
    threshold: 0.5,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = Number.parseInt(entry.target.getAttribute("data-target"))
        animateCounter(entry.target, target)
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  counters.forEach((counter) => observer.observe(counter))
}

// Service Filter (for services page)
const filterButtons = document.querySelectorAll(".filter-btn")
const serviceCards = document.querySelectorAll(".service-item")

if (filterButtons.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter")

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      button.classList.add("active")

      // Filter cards
      serviceCards.forEach((card) => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "block"
          card.classList.add("fade-in")
        } else {
          card.style.display = "none"
        }
      })
    })
  })
}

// Lazy Loading Images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  const lazyImages = document.querySelectorAll("img.lazy")
  lazyImages.forEach((img) => imageObserver.observe(img))
}

// Console Welcome Message
console.log("%c🐛 PestX - Pest Control Website", "color: #00B894; font-size: 20px; font-weight: bold;")
console.log("%cBuilt with HTML, Tailwind CSS, and JavaScript", "color: #F9A825; font-size: 14px;")
