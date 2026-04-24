document.addEventListener('DOMContentLoaded', () => {
    const danSelect = document.getElementById('dan-select');
    const tableContainer = document.getElementById('table-container');

    function renderDan(danNumber) {
        const card = document.createElement('div');
        card.className = 'dan-card';
        
        const title = document.createElement('div');
        title.className = 'dan-title';
        title.textContent = `${danNumber}단`;
        card.appendChild(title);

        for (let i = 1; i <= 9; i++) {
            const row = document.createElement('div');
            row.className = 'dan-row';
            
            const equation = document.createElement('span');
            equation.textContent = `${danNumber} × ${i}`;
            
            const result = document.createElement('span');
            result.textContent = danNumber * i;

            row.appendChild(equation);
            row.appendChild(result);
            card.appendChild(row);
        }

        return card;
    }

    function updateView() {
        const selectedValue = danSelect.value;
        tableContainer.innerHTML = '';

        if (selectedValue === 'all') {
            for (let i = 2; i <= 9; i++) {
                const card = renderDan(i);
                // 각 단마다 살짝 딜레이를 주어 순차적인 애니메이션 효과 적용
                card.style.animationDelay = `${(i - 2) * 0.1}s`;
                tableContainer.appendChild(card);
            }
        } else {
            const card = renderDan(parseInt(selectedValue));
            card.style.animationDelay = '0s';
            tableContainer.appendChild(card);
        }
    }

    danSelect.addEventListener('change', updateView);

    // Initial render
    updateView();
});
