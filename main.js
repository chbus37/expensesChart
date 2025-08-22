const chartBarsContainer = document.querySelector('.chart__bars-container');

fetch('./data.json')
  .then((response) => response.json())
  .then((data) => {
    let values = [];
    data.forEach((element) => {
      values.push(element.amount);
      chartBarsContainer.innerHTML += `
        <div class="chart__bar">
            <div class="chart__bar--label">$${element.amount}</div>
            <div class="chart__bar--day">${element.day}</div>
          </div>
      `;
    });
    let maxValue = Math.max(...values);
    let alturaMaxBar = 150;
    console.log(maxValue);
    let bars = document.querySelectorAll('.chart__bar');
    bars = [...bars];
    bars.forEach((bar) => {
      let nuevoValor = parseFloat(bar.childNodes[1].innerText.slice(1));

      let alturaActual = (nuevoValor * alturaMaxBar) / maxValue;
      bar.style.height = `${alturaActual}px`;
      // Pintar el maximo de otro color
      if (nuevoValor === maxValue) {
        bar.style.backgroundColor = 'hsl(186,34%,60%)';
      }
      bar.addEventListener('mouseover', (e) => {
        let labelElement = e.target.childNodes[1];
        labelElement.style.display = 'block';
      });

      bar.addEventListener('mouseout', (e) => {
        let labelElement = e.target.childNodes[1];
        labelElement.style.display = 'none';
      });
    });
  })
  .catch((error) => console.error('Error al cargar data.json:', error));
