// FILTERING
const catButtons = document.querySelectorAll(".filter-btn.cat");
const areaButtons = document.querySelectorAll(".filter-btn.area");
const compButtons = document.querySelectorAll(".filter-btn.comp");
const accessButtons = document.querySelectorAll(".filter-btn.access");
const cards = document.querySelectorAll(".service-card");
var catFilters = new Set();
var areaFilters = new Set();
var compFilters = new Set();
var accessFilters = new Set();
catFilters.add("all");


// PRICE SLIDER
const slider = document.querySelector('.range-slider');
const progress = slider.querySelector(".progress");
const minPriceInput = slider.querySelector(".min-price");
const maxPriceInput = slider.querySelector(".max-price");
const minInput = slider.querySelector(".min-input");
const maxInput = slider.querySelector(".max-input");

const updateProgress = () => {
  const minValue = parseInt(minInput.value)
  const maxValue = parseInt(maxInput.value)

  //total range of the slider
  const range = maxInput.max - minInput.min;
  //selected value range of the progress
  const valueRange = maxValue - minValue;
  const width = (valueRange / range) * 100;
  const minOffset = ((minValue - minInput.min) / range) * 100;

  //update progress width and position
  progress.style.width = width + "%";
  progress.style.left = minOffset + "%";

  minPriceInput.value = minValue;
  maxPriceInput.value = maxValue;
};

const updateRange = (event) => {
  const input = event.target;

  let min = parseInt(minPriceInput.value);
  let max = parseInt(maxPriceInput.value);

  if(input === minPriceInput && min > max){
    max = min;
    maxPriceInput.value = max
  } else if(input === maxPriceInput && max < min){
    min = max;
    minPriceInput.value = min
  }

  minInput.value = min;
  maxInput.value = max;

  updateProgress();
  filterSuggestions();
};

minPriceInput.addEventListener('input', updateRange)
maxPriceInput.addEventListener('input', updateRange)

minInput.addEventListener('input', () => {
 if(parseInt(minInput.value) >= parseInt(maxInput.value)){
  maxInput.value = minInput.value;
 }
 updateProgress();
 filterSuggestions();
});

maxInput.addEventListener('input', () => {
  if(parseInt(maxInput.value) <= parseInt(minInput.value)){
  minInput.value = maxInput.value;
 }
 updateProgress();
 filterSuggestions();
});

catButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("active")){
      if (btn.dataset.filter == "all"){
        catButtons.forEach(b => b.classList.remove("active"));
        catFilters.clear();
      }
      else{
        catFilters.delete("all");
        catButtons.forEach(b => {
          if (b.dataset.filter == "all"){
          b.classList.remove("active")
          }
        });
      }
      btn.classList.add("active");
      catFilters.add(btn.dataset.filter);
    }
    else if(!(btn.dataset.filter == "all")){
      btn.classList.remove("active");
      catFilters.delete(btn.dataset.filter);

      if (catFilters.size === 0){
        catButtons.forEach(b => {
          if (b.dataset.filter == "all"){
          b.classList.add("active")
          }
        });
        catFilters.add("all");
      }
    }


  filterSuggestions();
  });
});

areaButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("active")){
      btn.classList.add("active");
      areaFilters.add(btn.dataset.filter);
    }
    else if(!(btn.dataset.filter == "all")){
      btn.classList.remove("active");
      areaFilters.delete(btn.dataset.filter);
    }
  filterSuggestions();
  });
});

compButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("active")){
      btn.classList.add("active");
      compFilters.add(btn.dataset.filter);
    }
    else if(!(btn.dataset.filter == "all")){
      btn.classList.remove("active");
      compFilters.delete(btn.dataset.filter);
    }
  filterSuggestions();
  });
});

accessButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("active")){
      btn.classList.add("active");
      accessFilters.add(btn.dataset.filter);
    }
    else if(!(btn.dataset.filter == "all")){
      btn.classList.remove("active");
      accessFilters.delete(btn.dataset.filter);
    }
  filterSuggestions();
  });
});

//The filterSuggestions function applies all the filters
function filterSuggestions() {
const searchTerm = document.getElementById('searchBar').value.toLowerCase();
const noResults = document.getElementById('noResults');

let visibleCount = 0;

cards.forEach(card => {
                const text = card.textContent.toLowerCase();

                const matchesSearch = text.includes(searchTerm);

                const attributes=JSON.parse(card.dataset.categories);

                var catIncluded = false;
                var areaIncluded = false;
                var compIncluded = false;
                var accessIncluded = false;
                var priceIncluded = false;

                //Checks category filters
                if(catFilters.has("all")){
                catIncluded = true;
                }

                attributes.forEach(i => {
                if (catFilters.has(i)) {
                catIncluded = true;
                }
                });

                //Checks area filters
                if(areaFilters.size === 0){
                  areaIncluded = true;
                }
                else if (areaFilters.has(card.dataset.area)){
                  areaIncluded = true;
                }

                //Checks company filters
                if(compFilters.size === 0){
                  compIncluded = true;
                }
                else if (compFilters.has(card.dataset.comp)){
                  compIncluded = true;
                }

                //Checks access filters
                if(accessFilters.size === 0 || card.dataset.access=="Both"){
                  accessIncluded = true;
                }
                else if (accessFilters.has(card.dataset.access)){
                  accessIncluded = true;
                }

                //Checks price filters
                const cost=card.dataset.price;
                if(cost=="No-average-price" || (cost >= parseInt(minInput.value)  && cost <= parseInt(maxInput.value))){
                  priceIncluded = true;
                }

                if (matchesSearch) {
					        if (catIncluded == true && areaIncluded == true && compIncluded == true && accessIncluded == true && priceIncluded == true) {
                    card.classList.remove('hidden');
                    visibleCount++;
					        }
					        else{
					        card.classList.add('hidden');
					        }
                }
                else {
                    card.classList.add('hidden');
                }
            });

			            // Show/hide no results message
            if (visibleCount === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
            }
}

document.addEventListener('DOMContentLoaded', function() {
    filterSuggestions();
});

//Individual dropdowns
document.querySelectorAll('.dropdown-btn').forEach(btn => {
    // Toggle dropdown
    btn.addEventListener('click', (e) => {
      if (btn.classList.contains('cat')){
        const dropdownMenu = document.querySelector('.dropdown-cat');
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
        const dropSign = document.querySelector('.drop-cat');
        if (dropSign.textContent == "\u25BE"){
          dropSign.textContent = "\u25B4";
        }
        else{
          dropSign.textContent= "\u25BE";
        }
      }
      else if (btn.classList.contains('area')){
        const dropdownMenu = document.querySelector('.dropdown-area');
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
        const dropSign = document.querySelector('.drop-area');
        if (dropSign.textContent == "\u25BE"){
          dropSign.textContent = "\u25B4";
        }
        else{
          dropSign.textContent= "\u25BE";
        }
      }
      else if (btn.classList.contains('comp')){
        const dropdownMenu = document.querySelector('.dropdown-comp');
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
        const dropSign = document.querySelector('.drop-comp');
        if (dropSign.textContent == "\u25BE"){
          dropSign.textContent = "\u25B4";
        }
        else{
          dropSign.textContent= "\u25BE";
        }
      }
      else if (btn.classList.contains('access')){
        const dropdownMenu = document.querySelector('.dropdown-access');
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
        const dropSign = document.querySelector('.drop-access');
        if (dropSign.textContent == "\u25BE"){
          dropSign.textContent = "\u25B4";
        }
        else{
          dropSign.textContent= "\u25BE";
        }
      }
      else if (btn.classList.contains('price')){
        const dropdownMenu = document.querySelector('.dropdown-price');
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
        const dropSign = document.querySelector('.drop-price');
        if (dropSign.textContent == "\u25BE"){
          dropSign.textContent = "\u25B4";
        }
        else{
          dropSign.textContent= "\u25BE";
        }
      }
    });
});

// READ MORE
document.querySelectorAll(".read-more").forEach(btn => {
  btn.addEventListener("click", () => {
    const more = btn.nextElementSibling;
    const open = more.style.display === "block";
    more.style.display = open ? "none" : "block";
    btn.textContent = open ? "READ MORE" : "READ LESS";
  });
});

updateProgress();

// LOAD MORE (demo)
document.getElementById("loadMore").addEventListener("click", () => {
  alert("Load more would fetch more services from backend.");
});