const container = document.getElementById('container');

const first = document.createElement('div');
first.classList.add('content');
first.textContent = 'Wassup first dynamic content!';

container.appendChild(first);

const red = document.createElement('p');
red.classList.add('red-text');
red.style.color = 'red';
red.textContent = 'Sup Im red paragrah :)';

container.appendChild(red);

const blue = document.createElement('h3');
blue.classList.add('blue-text');
blue.style.color = 'blue';
blue.textContent = 'Yup IM the the Blue Heading YEAAA!';

container.appendChild(blue);

const box = document.createElement('div');
box.classList.add('div-box');
box.style.border = '1px solid black';
box.style.backgroundColor = 'pink';
  const boxHead = document.createElement('h1');
    boxHead.textContent = 'Head in a box here!';
    box.appendChild(boxHead);
  const boxPara = document.createElement('p');
    boxPara.textContent = 'Yea im Para dont call 12 >:(';
    box.appendChild(boxPara);

container.appendChild(box);

btn.addEventListener("click", function (e) {
  console.log(e.target);
});
btn.addEventListener("click", function (e) {
    e.target.style.background = 'blue';
});

const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    alert(button.id);
  });
});