document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memo-input');
    const addBtn = document.getElementById('add-btn');
    const memosContainer = document.getElementById('memos-container');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    function renderMemos() {
        memosContainer.innerHTML = '';
        
        if (memos.length === 0) {
            memosContainer.innerHTML = '<p style="text-align:center; color:#94a3b8; grid-column: 1 / -1; padding: 2rem 0;">아직 작성된 메모가 없습니다.</p>';
            return;
        }

        // Render from newest to oldest
        memos.slice().reverse().forEach(memo => {
            const memoCard = document.createElement('div');
            memoCard.className = 'memo-card';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'memo-content';
            contentDiv.textContent = memo.content; // textContent escapes HTML safely

            const footerDiv = document.createElement('div');
            footerDiv.className = 'memo-footer';

            const dateSpan = document.createElement('span');
            const dateObj = new Date(memo.id);
            dateSpan.textContent = dateObj.toLocaleDateString('ko-KR') + ' ' + dateObj.toLocaleTimeString('ko-KR', {hour: '2-digit', minute:'2-digit'});

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '삭제';
            deleteBtn.onclick = () => deleteMemo(memo.id);

            footerDiv.appendChild(dateSpan);
            footerDiv.appendChild(deleteBtn);

            memoCard.appendChild(contentDiv);
            memoCard.appendChild(footerDiv);

            memosContainer.appendChild(memoCard);
        });
    }

    function addMemo() {
        const content = memoInput.value.trim();
        if (!content) return;

        const newMemo = {
            id: Date.now(),
            content: content
        };

        memos.push(newMemo);
        saveMemos();
        renderMemos();
        
        memoInput.value = '';
        memoInput.focus();
    }

    function deleteMemo(id) {
        if(confirm('이 메모를 삭제하시겠습니까?')) {
            memos = memos.filter(memo => memo.id !== id);
            saveMemos();
            renderMemos();
        }
    }

    addBtn.addEventListener('click', addMemo);

    memoInput.addEventListener('keydown', (e) => {
        // Ctrl+Enter or Cmd+Enter to add memo
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            addMemo();
        }
    });

    // Initial render
    renderMemos();
});
