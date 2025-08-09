const categories = document.querySelectorAll(".btn")

categories.forEach(categorie =>{
    categorie.addEventListener("click", () =>{
        categories.forEach(btn => {
            btn.classList.remove("active")
        })
        categorie.classList.add("active")
    })
})


let btn_pizza = document.getElementById("Pizza")
let btn_pasta = document.getElementById("Pasta")
let btn_salade = document.getElementById("Salade")
let btn_hamburger = document.getElementById("Hamburger")


let pizza_content = `<div class="meal">
                <div class="img">
                    <img loading="lazy" src="pizza bianca.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Pizza Bianca
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="pizza bianca.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Pizza Bianca
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="pizza bianca.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Pizza Bianca
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="pizza bianca.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Pizza Bianca
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>`;
let pasta_content = `<div class="meal">
                <div class="img">
                    <img loading="lazy" src="pasta bolognese.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Pasta Bolognese
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="pasta bolognese.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Pasta Bolognese
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>`;
let salade_content = `<div class="meal">
                <div class="img">
                    <img loading="lazy" src="salade cesar.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Salad Cesar
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="salade cesar.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Salad Cesar
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="salade cesar.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Salad Cesar
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>`;
let hamburger_content = `<div class="meal">
                <div class="img">
                    <img loading="lazy" src="butger crispy.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Hamburger
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="butger crispy.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Hamburger
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>
            <div class="meal">
                <div class="img">
                    <img loading="lazy" src="butger crispy.jpg" alt="">
                </div>
                <div class="details">
                    <h3 class="title">
                        Hamburger
                    </h3>
                    <p class="price green">
                        6 <span class="dt red">Dt</span>
                    </p>
                </div>
            </div>`;


let container = document.getElementsByClassName("meals-container")[0]


btn_pizza.addEventListener("click", () => {
    container.innerHTML = pizza_content;
})
btn_pasta.addEventListener("click", () => {
    container.innerHTML = pasta_content;
})
btn_salade.addEventListener("click", () => {
    container.innerHTML = salade_content;
})
btn_hamburger.addEventListener("click", () => {
    container.innerHTML = hamburger_content;
})



window.addEventListener("load", () => {
    const loading = document.getElementsByClassName("loader-container")[0]
    loading.classList.add(
        "hidden"
    )
})



const btn = document.getElementById('back-to-top');

btn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    if (!btn.classList.contains('show-btn')) {
      btn.classList.remove('hide-btn');
      btn.classList.add('show-btn');
      btn.style.display = 'flex';  // Make sure it's visible
    }
  } else {
    if (!btn.classList.contains('hide-btn')) {
      btn.classList.remove('show-btn');
      btn.classList.add('hide-btn');
      // Hide after animation ends
      btn.addEventListener('animationend', () => {
        if (btn.classList.contains('hide-btn')) {
          btn.style.display = 'none';
        }
      }, { once: true });
    }
  }
});

// Initially hide the button
btn.style.display = 'none';
