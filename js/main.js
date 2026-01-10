document.addEventListener('DOMContentLoaded', () => {

    /* ======================
       MODAL DE SERVICIOS
    ====================== */

    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeModal = document.querySelector('.close-modal');
    const modalTabs = document.getElementById('modalTabs');
    const modalGallery = document.querySelector('.gallery-track');


    let sliderInterval = null;

    const services = {
        estadia: {
            title: 'Estadía',
            desc: 'Espacios cómodos diseñados para el descanso.',
            floors: {
                'Primer Piso': [
                    'img/tm-img-01.jpg',
                    'img/tm-img-02.jpg',
                    'img/tm-img-01.jpg',
                    'img/tm-img-01.jpg',
                ],
                'Segundo Piso': [
                    'img/tm-img-03.jpg',
                    'img/tm-img-04.jpg'
                ]
            }
        },
        pasadias: {
            title: 'Pasadías',
            desc: 'Disfruta un día completo de relax.',
            floors: {
                'Primer Piso': [
                    'img/tm-img-01.jpg',
                    'img/tm-img-02.jpg'
                ],
                'Segundo Piso': [
                    'img/tm-img-03.jpg',
                    'img/tm-img-04.jpg'
                ]
            }
        },
        eventos: {
            title: 'Eventos',
            desc: 'Bodas, reuniones y celebraciones.',
            images: [
                'img/eventos1.jpg',
                'img/eventos2.jpg',
                'img/eventos3.jpg'
            ]
        }
    };

    function openModal(serviceKey) {
        const service = services[serviceKey];
        if (!service) return;

        modalTitle.textContent = service.title;
        modalDesc.textContent = service.desc;

        if (modalGallery) modalGallery.innerHTML = '';
        if (modalTabs) modalTabs.innerHTML = '';

        // 👉 CASO 1: Estadía (con tabs)
        if (service.floors) {
            modalTabs.style.display = 'flex';

            const floors = Object.keys(service.floors);

            floors.forEach((floor, index) => {
                const tab = document.createElement('button');
                tab.className = 'modal-tab' + (index === 0 ? ' active' : '');
                tab.textContent = floor;

                tab.addEventListener('click', () => {
                    document.querySelectorAll('.modal-tab')
                        .forEach(t => t.classList.remove('active'));

                    tab.classList.add('active');
                    loadGallery(service.floors[floor]);
                });

                modalTabs.appendChild(tab);

                if (index === 0) {
                    loadGallery(service.floors[floor]);
                }
            });

        } 
        // 👉 CASO 2: Otros servicios (sin tabs)
        else {
            modalTabs.style.display = 'none';
            loadGallery(service.images);
        }

        modal.classList.add('active');
    }

    let currentSlide = 0;

    function loadGallery(images) {
        const track = document.querySelector('.gallery-track');
        if (!track) return;

        track.innerHTML = '';
        currentOffset = 0;

        images.forEach(img => {
            const image = document.createElement('img');
            image.src = img;
            track.appendChild(image);
        });

        clearInterval(sliderInterval);

        sliderInterval = setInterval(() => {
            const imageWidth = track.children[0].offsetWidth + 16;
            const maxOffset = (track.children.length - 2) * imageWidth;

            currentOffset += imageWidth;

            if (currentOffset > maxOffset) {
                currentOffset = 0;
            }

            track.style.transform = `translateX(-${currentOffset}px)`;
        }, 5000);
    }

    function startSlider() {
        clearInterval(sliderInterval);

        const slides = document.querySelectorAll('.gallery-slide');
        if (slides.length <= 1) return; // 👈 si solo hay uno, no se mueve

        sliderInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlide();
        }, 6000); // cada 4 segundos
    }

    function updateSlide() {
        const track = document.querySelector('.gallery-track');
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    setInterval(() => {
        const slides = document.querySelectorAll('.gallery-slide');
        if (!slides.length) return;

        currentSlide = (currentSlide + 1) % slides.length;
        updateSlide();
    }, 4000);

    document.querySelectorAll('.services-card').forEach(card => {
        card.addEventListener('click', () => {
            const service = card.dataset.service;
            openModal(service);
        });
    });

    function closeServiceModal() {
        modal.classList.remove('active');
        clearInterval(sliderInterval);
    }

    closeModal.addEventListener('click', closeServiceModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) closeServiceModal();
    });

});