document.addEventListener('DOMContentLoaded', () => {
    const studentForm = document.getElementById('studentForm');
    const profileCard = document.getElementById('profileCard');
    const formCard = document.querySelector('.form-card');
    const editBtn = document.getElementById('editBtn');

    // Handle Form Submission
    studentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Get input values
        const name = document.getElementById('name').value;
        const dob = document.getElementById('dob').value;
        const classYear = document.getElementById('classYear').value;
        const course = document.getElementById('course').value;
        const residencyInput = document.querySelector('input[name="residency"]:checked');
        const residency = residencyInput ? residencyInput.value : 'Not Selected';

        // 2. Validate (Basic check, though 'required' attribute handles most)
        if (!name || !dob || !classYear || !course || !residencyInput) {
            alert("Please fill in all fields.");
            return;
        }

        // 3. Update Profile Card
        document.getElementById('displayName').textContent = name;
        document.getElementById('displayDob').textContent = formatDate(dob);
        document.getElementById('displayClass').textContent = classYear;
        document.getElementById('displayCourse').textContent = course;
        document.getElementById('displayResidency').textContent = residency;

        // 4. Switch Views with Animation
        formCard.classList.add('hidden');
        profileCard.classList.remove('hidden');
        
        // Optional: Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Handle Edit Button (Go back to form)
    editBtn.addEventListener('click', () => {
        profileCard.classList.add('hidden');
        formCard.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Helper: Format Date (YYYY-MM-DD -> DD MMM YYYY)
    function formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    }
});
