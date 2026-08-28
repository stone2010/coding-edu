// 代码小白屋 - 提问页面JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initFormSteps();
    initFormPreview();
});

// 表单步骤导航
function initFormSteps() {
    const form = document.querySelector('.ask-form');
    const steps = document.querySelectorAll('.form-step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (!form || steps.length === 0) return;
    
    let currentStep = 1;
    const totalSteps = steps.length;
    
    // 更新步骤显示
    function updateSteps() {
        steps.forEach(step => {
            const stepNum = parseInt(step.getAttribute('data-step'));
            step.classList.remove('active');
            
            if (stepNum === currentStep) {
                step.classList.add('active');
            }
        });
        
        // 更新按钮状态
        prevBtn.disabled = currentStep === 1;
        
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-flex';
        } else {
            nextBtn.style.display = 'inline-flex';
            submitBtn.style.display = 'none';
        }
    }
    
    // 下一步
    nextBtn.addEventListener('click', function() {
        if (currentStep < totalSteps) {
            currentStep++;
            updateSteps();
            updatePreview();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // 上一步
    prevBtn.addEventListener('click', function() {
        if (currentStep > 1) {
            currentStep--;
            updateSteps();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // 表单提交
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 收集表单数据
        const formData = collectFormData();
        console.log('表单数据:', formData);
        
        // 这里可以添加实际的提交逻辑
        alert('问题提交成功！我们将尽快审核。');
        
        // 跳转到问题列表
        // window.location.href = 'questions.html';
    });
    
    // 收集表单数据
    function collectFormData() {
        return {
            category: document.querySelector('input[name="category"]:checked')?.value || '',
            title: document.getElementById('title')?.value || '',
            description: document.getElementById('description')?.value || '',
            tags: document.getElementById('tags')?.value || '',
            environment: document.getElementById('environment')?.value || '',
            code: document.getElementById('code')?.value || '',
            error: document.getElementById('error')?.value || ''
        };
    }
}

// 表单预览
function initFormPreview() {
    const titleInput = document.getElementById('title');
    const descriptionInput = document.getElementById('description');
    const tagsInput = document.getElementById('tags');
    const categoryInput = document.querySelector('input[name="category"]:checked');
    
    // 监听输入变化
    if (titleInput) {
        titleInput.addEventListener('input', updatePreview);
    }
    
    if (descriptionInput) {
        descriptionInput.addEventListener('input', updatePreview);
    }
    
    if (tagsInput) {
        tagsInput.addEventListener('input', updatePreview);
    }
    
    // 监听分类选择
    document.querySelectorAll('input[name="category"]').forEach(input => {
        input.addEventListener('change', updatePreview);
    });
}

// 更新预览
function updatePreview() {
    const titlePreview = document.getElementById('preview-title');
    const categoryPreview = document.getElementById('preview-category');
    const contentPreview = document.getElementById('preview-content');
    const tagsPreview = document.getElementById('preview-tags');
    
    // 获取表单数据
    const title = document.getElementById('title')?.value || '问题标题将在这里显示';
    const description = document.getElementById('description')?.value || '问题详情将在这里显示...';
    const tags = document.getElementById('tags')?.value || '';
    const category = document.querySelector('input[name="category"]:checked');
    
    // 更新预览
    if (titlePreview) {
        titlePreview.textContent = title;
    }
    
    if (categoryPreview && category) {
        const categoryNames = {
            'python': 'Python',
            'web': 'Web开发',
            'robot': '机器人编程',
            'data': '数据结构',
            'other': '其他问题'
        };
        categoryPreview.textContent = categoryNames[category.value] || '分类';
    }
    
    if (contentPreview) {
        contentPreview.textContent = description;
    }
    
    if (tagsPreview && tags) {
        const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag);
        tagsPreview.innerHTML = tagsArray.map(tag => 
            `<span class="tag">${tag}</span>`
        ).join('');
    }
}

// 标签输入处理
document.addEventListener('DOMContentLoaded', function() {
    const tagsInput = document.getElementById('tags');
    
    if (tagsInput) {
        tagsInput.addEventListener('keydown', function(e) {
            if (e.key === ',' || e.key === 'Enter') {
                e.preventDefault();
                
                const value = this.value.trim();
                if (value) {
                    // 检查是否已经有逗号分隔
                    if (!value.endsWith(',')) {
                        this.value = value + ', ';
                    }
                }
            }
        });
    }
});

// 代码编辑器增强（简单版本）
document.addEventListener('DOMContentLoaded', function() {
    const codeInput = document.getElementById('code');
    
    if (codeInput) {
        // 添加Tab键支持
        codeInput.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                e.preventDefault();
                
                const start = this.selectionStart;
                const end = this.selectionEnd;
                
                this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
                
                this.selectionStart = this.selectionEnd = start + 4;
            }
        });
        
        // 自动闭合括号
        codeInput.addEventListener('input', function(e) {
            const pairs = {
                '(': ')',
                '[': ']',
                '{': '}',
                '"': '"',
                "'": "'"
            };
            
            const char = e.data;
            
            if (pairs[char]) {
                const start = this.selectionStart;
                const end = this.selectionEnd;
                
                if (start === end) {
                    this.value = this.value.substring(0, start) + char + pairs[char] + this.value.substring(end);
                    this.selectionStart = this.selectionEnd = start + 1;
                }
            }
        });
    }
});

// 分类选择交互
document.addEventListener('DOMContentLoaded', function() {
    const categoryOptions = document.querySelectorAll('.category-option');
    
    categoryOptions.forEach(option => {
        option.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
                
                // 更新视觉状态
                categoryOptions.forEach(opt => {
                    const card = opt.querySelector('.category-card');
                    if (card) {
                        card.classList.remove('selected');
                    }
                });
                
                const card = this.querySelector('.category-card');
                if (card) {
                    card.classList.add('selected');
                }
            }
        });
    });
});

// 字符计数器
function addCharCounter(inputId, maxLength) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    counter.textContent = `0 / ${maxLength}`;
    
    input.parentNode.appendChild(counter);
    
    input.addEventListener('input', function() {
        const length = this.value.length;
        counter.textContent = `${length} / ${maxLength}`;
        
        if (length > maxLength) {
            counter.style.color = '#EF4444';
        } else {
            counter.style.color = '#6B7280';
        }
    });
}

// 为输入框添加字符计数器
document.addEventListener('DOMContentLoaded', function() {
    addCharCounter('title', 100);
    addCharCounter('description', 2000);
});

// 自动保存草稿
function initAutoSave() {
    const form = document.querySelector('.ask-form');
    if (!form) return;
    
    const saveKey = 'ask_draft';
    
    // 加载草稿
    const draft = localStorage.getItem(saveKey);
    if (draft) {
        try {
            const data = JSON.parse(draft);
            
            if (data.category) {
                const radio = document.querySelector(`input[name="category"][value="${data.category}"]`);
                if (radio) radio.checked = true;
            }
            
            if (data.title) {
                const titleInput = document.getElementById('title');
                if (titleInput) titleInput.value = data.title;
            }
            
            if (data.description) {
                const descInput = document.getElementById('description');
                if (descInput) descInput.value = data.description;
            }
            
            if (data.tags) {
                const tagsInput = document.getElementById('tags');
                if (tagsInput) tagsInput.value = data.tags;
            }
            
            console.log('草稿已加载');
        } catch (e) {
            console.error('加载草稿失败:', e);
        }
    }
    
    // 自动保存
    let saveTimeout;
    
    form.addEventListener('input', function() {
        clearTimeout(saveTimeout);
        
        saveTimeout = setTimeout(() => {
            const data = {
                category: document.querySelector('input[name="category"]:checked')?.value || '',
                title: document.getElementById('title')?.value || '',
                description: document.getElementById('description')?.value || '',
                tags: document.getElementById('tags')?.value || ''
            };
            
            localStorage.setItem(saveKey, JSON.stringify(data));
            console.log('草稿已保存');
        }, 1000);
    });
    
    // 提交后清除草稿
    form.addEventListener('submit', function() {
        localStorage.removeItem(saveKey);
    });
}

// 初始化自动保存
document.addEventListener('DOMContentLoaded', initAutoSave);
