(() => {
 const button = document.querySelector('#copyBusiness')
 const status = document.querySelector('#copyResult')
 if (!button || !status) return
 const card = "Assignment Venue Center (AVC)\nDarbhanga, Bihar, India\nWebsite  https://assignmentvenuecentre.me/\nFacebook  https://www.facebook.com/assignmentvenuecentre\nLinkedIn (Mehdi Hasan)  https://www.linkedin.com/in/mehdihasan-avc/\nCompany brochure  https://assignmentvenuecentre.me/brochure.html\nPartnerships  https://assignmentvenuecentre.me/partners.html#advertise\nEmail  info@assignmentvenuecentre.me\nWhatsApp  https://wa.me/919162530999"
 button.hidden = false
 button.addEventListener('click', async () => {
   try {
     await navigator.clipboard.writeText(card)
     status.textContent = 'Contact copied'
   } catch {
     status.textContent = card
   }
 })
})()
