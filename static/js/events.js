// ============================================================
//  events.js  –  City of Miami Events Page
// ============================================================

// ----------------------------------------------------------
// PLACEHOLDER EVENT DATA
// ----------------------------------------------------------
const EVENTS = [
    {
        id: 1,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 3, 4),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 2,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 3, 4),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 3,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 3, 11),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 4,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 3, 11),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 5,
        title: "From the Heart to the Hands: Dolce & Gabbana",
        date: new Date(2026, 3, 13), 
        timeLabel: "Feb 6-June 14 @ 10:00am – 7:00pm on Mon-Wed and @ 10:00am – 10:00pm on Thu-Sat ",
        location: "Institute of Contemporary Art Miami",
        address: "61 NE 41st St, Miami, FL 33137",
        description:
            "This exhibition features more than 300 pieces drawn from archival and recent collections, with themes including Italian regional traditions, artisanal craft, opera and ballet, and the enduring spirit of the dolce vita, explored through fashion, architecture and folklore. Works by visual artists such as Quayola, Alberto Maria Colombo, Obvious, Vittorio Bonapace and Felice Limosani appear alongside the brand’s designs are present in the exhibition.",
        link: "https://www.miamiandbeaches.com/event/from-the-heart-to-the-hands-dolceandgabbana/35961",
        image: "images/event8.jpg"
    },
    {
        id: 6,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 3, 18),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 7,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 3, 18),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 8,
        title: "Miami Marlins vs. St. Louis Cardinals",
        date: new Date(2026, 3, 20),
        timeLabel: "April 20-21 @ 6:40pm and April 22 @ 12:10pm ",
        location: "Loan Depot Park",
        address: "501 Marlins Way, Miami, FL 33125",
        description:
            "The Miami Marlins take on the St. Louis Cardinals in a three-game series of baseball.",
        link: "https://www.mlb.com/marlins/tickets/single-game-tickets",
        image: "images/event10.jpg"
    },
    {
        id: 9,
        title: "From the Heart to the Hands: Dolce & Gabbana",
        date: new Date(2026, 3, 20), 
        timeLabel: "Feb 6-June 14 @ 10:00am – 7:00pm on Mon-Wed and @ 10:00am – 10:00pm on Thu-Sat ",
        location: "Institute of Contemporary Art Miami",
        address: "61 NE 41st St, Miami, FL 33137",
        description:
            "This exhibition features more than 300 pieces drawn from archival and recent collections, with themes including Italian regional traditions, artisanal craft, opera and ballet, and the enduring spirit of the dolce vita, explored through fashion, architecture and folklore. Works by visual artists such as Quayola, Alberto Maria Colombo, Obvious, Vittorio Bonapace and Felice Limosani appear alongside the brand’s designs are present in the exhibition.",
        link: "https://www.miamiandbeaches.com/event/from-the-heart-to-the-hands-dolceandgabbana/35961",
        image: "images/event8.jpg"
    },
    {
        id: 10,
        title: "eMerge Americas",
        date: new Date(2026, 3, 22),
        timeLabel: "April 22-24",
        location: "Miami Beach Convention Center",
        address: "1901 Convention Center Drive, Miami Beach, FL 33139",
        description:
            "The eMerge Americas conference involves two days of networking, speakers, exhibitions, and workshops. The event focuses on advancements in technology and can help the attendees shape the future of innovation.",
        link: "https://emergeamericas.com/",
        image: "images/event9.jpg"
    },
    {
        id: 11,
        title: "“UniVERSE” Film Premiere at the Phillip & Patricia Frost Museum of Science",
        date: new Date(2026, 3, 25),
        timeLabel: "April 25 by Appointment",
        location: "Phillip & Patricia Frost Museum of Science",
        address: "1101 Biscayne Blvd, Miami, FL 33132",
        description:
            "The “UniVERSE” Film Premiere is a Frost Science planetarium for students K-12 as part of the O, Miami Poetry Festival, a series of poetry events to celebrate National Poetry Month.",
        link: "https://www.frostscience.org/event/earth-day-2026/",
        image: "images/event14.webp"
    },
    {
        id: 12,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 3, 25),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 13,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 3, 25),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 14,
        title: "Paws in the Park at Altos del Mar Park",
        date: new Date(2026, 3, 26),
        timeLabel: "April 26 @ 5:00pm - 10:00pm",
        location: "Altos Del Mar Park",
        address: "241 77th St, Miami Beach, FL 33141",
        description:
            "Paws in the Park at Miami Beach combines poetry with the joy of pets, including poetry performances, dog adoptions, live art, and magazine making. It is part of the O, Miami Poetry Festival, a series of poetry events to celebrate National Poetry Month.",
        link: "https://omiami.org/projects-and-events/paws-in-the-park",
        image: "images/event15.jpg"
    },
    {
        id: 15,
        title: "From the Heart to the Hands: Dolce & Gabbana",
        date: new Date(2026, 3, 27), 
        timeLabel: "Feb 6-June 14 @ 10:00am – 7:00pm on Mon-Wed and @ 10:00am – 10:00pm on Thu-Sat ",
        location: "Institute of Contemporary Art Miami",
        address: "61 NE 41st St, Miami, FL 33137",
        description:
            "This exhibition features more than 300 pieces drawn from archival and recent collections, with themes including Italian regional traditions, artisanal craft, opera and ballet, and the enduring spirit of the dolce vita, explored through fashion, architecture and folklore. Works by visual artists such as Quayola, Alberto Maria Colombo, Obvious, Vittorio Bonapace and Felice Limosani appear alongside the brand’s designs are present in the exhibition.",
        link: "https://www.miamiandbeaches.com/event/from-the-heart-to-the-hands-dolceandgabbana/35961",
        image: "images/event8.jpg"
    },
    {
        id: 16,
        title: "ZipOdes Finale",
        date: new Date(2026, 3, 29),
        timeLabel: "April 29 @ 6:00pm - 9:00pm",
        location: "Vizcaya Museum & Gardens",
        address: "3251 S Miami Ave, Miami, FL 33129",
        description:
            "ZipOdes Finale at Vizcaya Late is the Finale to the O, Miami Poetry Festival, a series of poetry events to celebrate National Poetry Month, featuring Miami’s own ZipOde poetic form.",
        link: "https://omiami.org/projects-and-events/zipodes-finale-at-vizcaya-late-2026",
        image: "images/event13.jpg"
    },
    {
        id: 17,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 4, 2),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 18,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 4, 2),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 19,
        title: "Miami Formula 1 Grand Prix",
        date: new Date(2026, 4, 3),
        timeLabel: "May 3 @ 4:00pm",
        location: "Miami International Autodrome",
        address: "Miami Gardens, FL 33056",
        description:
            "This Formula 1 race event is held at the Miami International Autodrome and features high-speed, entertaining races.",
        link: "https://f1miamigp.com/?srsltid=AfmBOoq5vjL6mcipVOfGmv-teRWdjU_LFJCGgMS3i27ZFG-5dDt3OJNu",
        image: "images/event12.webp"
    },
    {
        id: 20,
        title: "Candlelight: Featuring Vivaldi’s Four Seasons & More",
        date: new Date(2026, 4, 3),
        timeLabel: "May 3 @ 6:30pm – 7:35pm EST",
        location: "Hotel Colonnade Coral Gables",
        address: "180 Aragon Ave, Coral Gables, FL 33134",
        description:
            "This event, taking place at the Hotel Colonnade Coral Gables, features the Listeso String Quartet performing a 65-minute program under the soft glow of candlelight. The program includes all four violin concertos from The Four Seasons alongside Vivaldi’s Sonata No. 12 in D minor, 'La Follia'.",
        link: "https://www.miamiandbeaches.com/event/candlelight-featuring-vivaldis-four-seasons-and-more/36897",
        image: "images/event7.jpg"
    },
    {
        id: 21,
        title: "From the Heart to the Hands: Dolce & Gabbana",
        date: new Date(2026, 4, 4), 
        timeLabel: "Feb 6-June 14 @ 10:00am – 7:00pm on Mon-Wed and @ 10:00am – 10:00pm on Thu-Sat ",
        location: "Institute of Contemporary Art Miami",
        address: "61 NE 41st St, Miami, FL 33137",
        description:
            "This exhibition features more than 300 pieces drawn from archival and recent collections, with themes including Italian regional traditions, artisanal craft, opera and ballet, and the enduring spirit of the dolce vita, explored through fashion, architecture and folklore. Works by visual artists such as Quayola, Alberto Maria Colombo, Obvious, Vittorio Bonapace and Felice Limosani appear alongside the brand’s designs are present in the exhibition.",
        link: "https://www.miamiandbeaches.com/event/from-the-heart-to-the-hands-dolceandgabbana/35961",
        image: "images/event8.jpg"
    },
    {
        id: 22,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 4, 9),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 24,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 4, 16),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 26,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 4, 23),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 28,
        title: "West African Dance and Drum Classes",
        date: new Date(2026, 4, 30),
        timeLabel: "April 4-May 30 @ 2:45pm-4:30pm each Saturday",
        location: "Little Haiti Cultural Complex",
        address: "212 NE 59th Terrace, Miami, FL 33137",
        description:
            "Immerse yourself in this tradition through learning how to drum and dance. The skilled instructors will guide you through experiencing energetic routines and the joy of drumming and dancing. No prior experience is necessary.",
        link: "https://www.eventbrite.com/e/weekly-west-african-dance-drum-classes-with-delou-africa-inc-tickets-1979063471117",
        image: "images/event11.webp"
    },
    {
        id: 23,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 4, 9),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 25,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 4, 16),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 27,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 4, 23),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    },
    {
        id: 29,
        title: "Feline Visions: International Cat Salon Art Exhibit",
        date: new Date(2026, 4, 30),
        timeLabel: "April 4 @ by Appointment",
        location: "Gato Gordo Gallery",
        address: "4600 NW 7th Ave, Miami, FL 33127",
        description:
            "This exhibition features many visual arts pieces inspired by cats across many different contexts. The artworks are in many different art styles with a variety of techniques.",
        link: "https://www.miamiandbeaches.com/event/feline-visions-international-cat-salon-art-exhibit/38649",
        image: "images/event16.webp"
    }
];

// ----------------------------------------------------------
// HELPERS
// ----------------------------------------------------------
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function ordinalSuffix(n) {
    const v = n % 100;
    if (v >= 11 && v <= 13) return "th";
    switch (v % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
    }
}

/** Return the Monday of the week containing `date`. */
function getWeekStart(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    const day = d.getDay();                 // 0 = Sun
    const diff = day === 0 ? -6 : 1 - day; // shift to Monday
    d.setDate(d.getDate() + diff);
    return d;
}

/** Return the Sunday (end) of the week starting on `weekStart`. */
function getWeekEnd(weekStart) {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + 6);
    d.setHours(23, 59, 59, 999);
    return d;
}

/** Build the HTML label shown inside the date-range bar. */
function buildRangeLabel(weekStart, weekEnd, isCurrentWeek) {
    const eMonth = MONTHS_LONG[weekEnd.getMonth()];
    const eDay = weekEnd.getDate();
    const eSuf = ordinalSuffix(eDay);

    if (isCurrentWeek) {
        return `Now &ndash; ${eMonth} ${eDay}<sup>${eSuf}</sup>`;
    }

    const sMonth = MONTHS_LONG[weekStart.getMonth()];
    const sDay = weekStart.getDate();
    const sSuf = ordinalSuffix(sDay);

    // Same month → "March 10th – 16th"
    if (weekStart.getMonth() === weekEnd.getMonth()) {
        return `${sMonth} ${sDay}<sup>${sSuf}</sup> &ndash; ${eDay}<sup>${eSuf}</sup>`;
    }
    return `${sMonth} ${sDay}<sup>${sSuf}</sup> &ndash; ${eMonth} ${eDay}<sup>${eSuf}</sup>`;
}

/** Get static-file base URL injected by Flask. */
function getStaticBase() {
    const el = document.getElementById("eventsPage");
    return el ? (el.dataset.static || "/static/") : "/static/";
}

// ----------------------------------------------------------
// STATE
// ----------------------------------------------------------
const today = new Date();
let currentWeekStart = getWeekStart(today);
let selectedDay = null;   // null = show whole week; Date = filter to that day
let dropdownOpen = false;

// ----------------------------------------------------------
// RENDER
// ----------------------------------------------------------
function render() {
    const weekEnd = getWeekEnd(currentWeekStart);
    const todayWeekStart = getWeekStart(today);
    const isCurrentWeek = currentWeekStart.getTime() === todayWeekStart.getTime();
    const staticBase = getStaticBase();

    // ── date range bar label ──────────────────────────────────
    document.getElementById("dateRangeText").innerHTML =
        buildRangeLabel(currentWeekStart, weekEnd, isCurrentWeek);

    // ── month label ───────────────────────────────────────────
    document.getElementById("monthLabel").textContent =
        `${MONTHS_LONG[currentWeekStart.getMonth()]} ${currentWeekStart.getFullYear()}`;

    // ── dropdown ──────────────────────────────────────────────
    renderDropdown(weekEnd);

    // ── filter events ─────────────────────────────────────────
    let visibleEvents;
    if (selectedDay) {
        // Single day filter
        visibleEvents = EVENTS.filter(ev =>
            ev.date.getFullYear() === selectedDay.getFullYear() &&
            ev.date.getMonth() === selectedDay.getMonth() &&
            ev.date.getDate() === selectedDay.getDate()
        );
    } else {
        // Full week
        visibleEvents = EVENTS.filter(ev => ev.date >= currentWeekStart && ev.date <= weekEnd);
    }

    // ── build event list HTML ─────────────────────────────────
    const list = document.getElementById("eventsList");

    if (visibleEvents.length === 0) {
        const label = selectedDay
            ? `${DAYS_SHORT[selectedDay.getDay()]}, ${MONTHS_LONG[selectedDay.getMonth()]} ${selectedDay.getDate()}`
            : "this week";
        list.innerHTML = `<div class="no-events">No events scheduled for ${label}.</div>`;
        return;
    }

    list.innerHTML = visibleEvents.map((ev, idx) => {
        const badgeClass = idx % 2 === 0 ? "badge-teal" : "badge-tan";
        const dayName = DAYS_SHORT[ev.date.getDay()];
        const dayNum = ev.date.getDate();
        const imgStyle = ev.image
            ? `background-image: url('${staticBase}${ev.image}');`
            : "";

        return `
      <div class="event-item ${badgeClass}">
        <div class="event-title-header">${ev.title}</div>
        <div class="event-body">
          <div class="event-day-badge">
            <span class="badge-day-name">${dayName}</span>
            <span class="badge-day-num">${dayNum}</span>
          </div>
          <div class="event-card">
            <div class="event-card-image" style="${imgStyle}"></div>
            <div class="event-card-details">
              <div class="event-time">${ev.timeLabel}</div>
              <div class="event-location">
                <strong>${ev.location}</strong> ${ev.address}
              </div>
              <div class="event-time"><a style="color: #4f9da3;" " target="_blank" rel="noopener noreferrer" href=${ev.link}>${ev.link}</a></div>
              <div class="event-description">${ev.description}</div>
            </div>
          </div>
        </div>
      </div>
    `;
    }).join("");
}

// ----------------------------------------------------------
// DROPDOWN
// ----------------------------------------------------------
function renderDropdown(weekEnd) {
    // Remove any existing dropdown
    const existing = document.getElementById("weekDropdown");
    if (existing) existing.remove();

    if (!dropdownOpen) return;

    const bar = document.querySelector(".date-range-bar");
    const dropdown = document.createElement("div");
    dropdown.id = "weekDropdown";
    dropdown.className = "week-dropdown";

    // Build one row per day Mon–Sun
    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(currentWeekStart);
        d.setDate(d.getDate() + i);
        days.push(d);
    }

    // Count events per day for the dot indicator
    const dayEnd = new Date(weekEnd);

    days.forEach(d => {
        const hasEvents = EVENTS.some(ev =>
            ev.date.getFullYear() === d.getFullYear() &&
            ev.date.getMonth() === d.getMonth() &&
            ev.date.getDate() === d.getDate()
        );

        const isToday =
            d.getFullYear() === today.getFullYear() &&
            d.getMonth() === today.getMonth() &&
            d.getDate() === today.getDate();

        const isSelected = selectedDay &&
            d.getFullYear() === selectedDay.getFullYear() &&
            d.getMonth() === selectedDay.getMonth() &&
            d.getDate() === selectedDay.getDate();

        const btn = document.createElement("button");
        btn.className = "week-dropdown-day" +
            (isToday ? " is-today" : "") +
            (isSelected ? " is-selected" : "");

        btn.innerHTML = `
      <span class="wd-day-name">${DAYS_SHORT[d.getDay()]}</span>
      <span class="wd-day-num">${d.getDate()}</span>
      ${hasEvents ? '<span class="wd-dot"></span>' : '<span class="wd-dot wd-dot--empty"></span>'}
    `;

        btn.addEventListener("click", () => {
            if (isSelected) {
                // clicking same day again → show whole week
                selectedDay = null;
            } else {
                selectedDay = new Date(d);
            }
            dropdownOpen = false;
            render();
        });

        dropdown.appendChild(btn);
    });

    // "All week" reset row
    const allBtn = document.createElement("button");
    allBtn.className = "week-dropdown-all" + (!selectedDay ? " is-selected" : "");
    allBtn.textContent = "All week";
    allBtn.addEventListener("click", () => {
        selectedDay = null;
        dropdownOpen = false;
        render();
    });
    dropdown.appendChild(allBtn);

    // Position below the bar
    bar.style.position = "relative";
    bar.appendChild(dropdown);
}

function closeDropdown() {
    dropdownOpen = false;
    const el = document.getElementById("weekDropdown");
    if (el) el.remove();
}

// ----------------------------------------------------------
// NAVIGATION
// ----------------------------------------------------------
document.getElementById("prevBtn").addEventListener("click", () => {
    currentWeekStart = new Date(currentWeekStart);
    currentWeekStart.setDate(currentWeekStart.getDate() - 7);
    selectedDay = null;
    dropdownOpen = false;
    render();
});

document.getElementById("nextBtn").addEventListener("click", () => {
    currentWeekStart = new Date(currentWeekStart);
    currentWeekStart.setDate(currentWeekStart.getDate() + 7);
    selectedDay = null;
    dropdownOpen = false;
    render();
});

document.getElementById("todayBtn").addEventListener("click", () => {
    currentWeekStart = getWeekStart(today);
    selectedDay = null;
    dropdownOpen = false;
    render();
});

document.getElementById("dropdownBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownOpen = !dropdownOpen;
    render();
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
    if (!e.target.closest(".date-range-bar")) {
        closeDropdown();
    }
});

// ----------------------------------------------------------
// INIT
// ----------------------------------------------------------
render();