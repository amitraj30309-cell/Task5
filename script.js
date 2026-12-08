const pages = {

home: `
<section class="hero">
    <div class="hero-content">
        <h2>Welcome to My Campus Guide</h2>
        <p>
            A simple Single Page Application that helps students
            explore courses, activities and campus information.
        </p>
        <button onclick="loadPage('courses')">
            Explore Courses
        </button>
    </div>
</section>

<div class="grid">

    <div class="card">
        <h3>Academic Programs</h3>
        <p>
            Learn about various courses and specializations.
        </p>
    </div>

    <div class="card">
        <h3>Campus Events</h3>
        <p>
            Stay updated with workshops and cultural programs.
        </p>
    </div>

    <div class="card">
        <h3>Student Support</h3>
        <p>
            Access guidance, placement and learning resources.
        </p>
    </div>

</div>
`,

courses: `
<h2 class="title">Available Courses</h2>

<div class="grid">

<div class="card">
<h3>MCA</h3>
<p>Master of Computer Applications program.</p>
</div>

<div class="card">
<h3>BCA</h3>
<p>Bachelor of Computer Applications.</p>
</div>

<div class="card">
<h3>BBA</h3>
<p>Business administration and management studies.</p>
</div>

<div class="card">
<h3>PGDTE</h3>
<p>Digital Technology and Entrepreneurship program.</p>
</div>

</div>
`,

events: `
<h2 class="title">Upcoming Events</h2>

<div class="grid">

<div class="card">
<h3>Tech Fest 2026</h3>
<p>
Coding competition, project exhibition and workshops.
</p>
</div>

<div class="card">
<h3>Sports Meet</h3>
<p>
Annual sports activities and competitions.
</p>
</div>

<div class="card">
<h3>Cultural Program</h3>
<p>
Dance, music and talent showcase events.
</p>
</div>

</div>
`,

contact: `
<h2 class="title">Contact Us</h2>

<div class="contact-box">

<input type="text" placeholder="Your Name">

<input type="email" placeholder="Your Email">

<textarea rows="5"
placeholder="Enter your message"></textarea>

<button>Send Message</button>

</div>
`
};

function loadPage(page){
document.getElementById("content").innerHTML =
pages[page];
}

document.addEventListener("click",function(e){

if(e.target.matches("[data-page]")){

e.preventDefault();

const page =
e.target.dataset.page;

history.pushState(
{page},
"",
e.target.getAttribute("href")
);

loadPage(page);
}
});

window.addEventListener("popstate",function(e){

const page =
e.state?.page || "home";

loadPage(page);

});

loadPage("home");