// 全局变量
let currentPage = 'home';
let currentNames = [];
let currentPageIndex = 0;
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
let currentBazi = null;
let baziCalculator = null;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadFavorites();
});

// 初始化应用
function initializeApp() {
    // 初始化八字计算器
    baziCalculator = new BaziCalculator();

    // 初始化年份选项
    initializeYearOptions();

    // 绑定导航事件
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // 绑定表单提交事件
    document.getElementById('nameForm').addEventListener('submit', function(e) {
        e.preventDefault();
        generateNames();
    });

    // 绑定日期变化事件
    document.getElementById('birthYear').addEventListener('change', updateBirthDays);
    document.getElementById('birthMonth').addEventListener('change', updateBirthDays);

    // 绑定分页事件
    document.getElementById('prevPage').addEventListener('click', () => changePage(-1));
    document.getElementById('nextPage').addEventListener('click', () => changePage(1));

    // 绑定模态框关闭事件
    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('nameModal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });

    // 初始化页面
    showPage('home');
}

// 更新日期选项
function updateBirthDays() {
    const year = parseInt(document.getElementById('birthYear').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    const daySelect = document.getElementById('birthDay');

    if (!year || !month) {
        daySelect.innerHTML = '<option value="">日期</option>';
        return;
    }

    const daysInMonth = new Date(year, month, 0).getDate();
    daySelect.innerHTML = '<option value="">日期</option>';

    for (let day = 1; day <= daysInMonth; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = day + '日';
        daySelect.appendChild(option);
    }
}

// 初始化年份选项
function initializeYearOptions() {
    const yearSelect = document.getElementById('birthYear');
    const currentYear = new Date().getFullYear();

    // 清空现有选项
    yearSelect.innerHTML = '<option value="">年份</option>';

    // 从1950年到2099年
    for (let year = 1950; year <= 2099; year++) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year + '年';
        yearSelect.appendChild(option);
    }

    // 设置默认为当前年份
    if (currentYear >= 1950 && currentYear <= 2099) {
        yearSelect.value = currentYear;
    }
}

// 页面切换
function showPage(pageName) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // 移除所有导航按钮的active类
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 显示目标页面
    document.getElementById(pageName).classList.add('active');

    // 激活对应的导航按钮
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    currentPage = pageName;

    // 如果切换到收藏页面，刷新收藏列表
    if (pageName === 'favorites') {
        loadFavorites();
    }
}

// 生成名字
function generateNames() {
    const formData = new FormData(document.getElementById('nameForm'));
    const params = {
        surname: formData.get('surname').trim(),
        gender: formData.get('gender'),
        birthYear: parseInt(formData.get('birthYear')),
        birthMonth: parseInt(formData.get('birthMonth')),
        birthDay: parseInt(formData.get('birthDay')),
        birthHour: formData.get('birthHour') ? parseInt(formData.get('birthHour')) : null,
        calendarType: formData.get('calendarType'),
        nameLength: parseInt(formData.get('nameLength')),
        style: formData.get('style')
    };

    console.log('输入参数:', params);

    // 验证输入
    if (!validateInput(params)) {
        return;
    }

    // 计算八字
    try {
        console.log('开始计算八字...');
        currentBazi = baziCalculator.calculateBazi(
            params.birthYear,
            params.birthMonth,
            params.birthDay,
            params.birthHour || 12
        );
        console.log('八字计算成功:', currentBazi);

        // 显示八字分析结果
        displayBaziAnalysis();

        // 生成名字
        currentNames = generateNameListWithBazi(params, currentBazi);
        currentPageIndex = 0;

        // 显示结果
        displayNames();
    } catch (error) {
        alert('八字计算失败，请检查出生时间是否正确');
        console.error('八字计算错误:', error);
        console.error('错误堆栈:', error.stack);
    }
}

// 输入验证
function validateInput(params) {
    if (!params.surname) {
        alert('请输入姓氏');
        return false;
    }

    if (!params.gender) {
        alert('请选择性别');
        return false;
    }

    if (!params.birthYear || !params.birthMonth || !params.birthDay) {
        alert('请选择完整的出生日期');
        return false;
    }

    if (params.surname.length > 2) {
        alert('姓氏过长，请输入正确的姓氏');
        return false;
    }

    // 验证日期的合理性
    const date = new Date(params.birthYear, params.birthMonth - 1, params.birthDay);
    if (date.getFullYear() !== params.birthYear ||
        date.getMonth() !== params.birthMonth - 1 ||
        date.getDate() !== params.birthDay) {
        alert('出生日期不正确，请重新选择');
        return false;
    }

    return true;
}

// 生成名字列表（带八字分析）
function generateNameListWithBazi(params, bazi) {
    const names = [];
    const { surname, gender, nameLength, style } = params;

    // 获取对应的字符库
    let characterPool = getCharacterPoolWithBazi(gender, style, bazi);

    // 获取生肖信息
    const zodiacInfo = nameDatabase.zodiac[params.birthYear] || null;

    // 生成多个名字组合
    for (let i = 0; i < 60; i++) {
        const name = generateSingleNameWithBazi(surname, nameLength, characterPool, zodiacInfo, style, bazi);
        if (name && !isDuplicate(names, name)) {
            names.push(name);
        }
    }

    // 按评分排序（八字匹配度权重更高）
    return names.sort((a, b) => b.baziScore - a.baziScore);
}

// 显示八字分析结果
function displayBaziAnalysis() {
    const baziSection = document.getElementById('baziAnalysis');
    const baziContent = document.getElementById('baziContent');

    if (!currentBazi) return;

    const report = baziCalculator.generateReport(currentBazi);

    baziContent.innerHTML = `
        <div class="bazi-overview">
            <h3>八字排盘</h3>
            <div class="bazi-pillars">
                <div class="pillar">
                    <strong>年柱</strong><br>
                    ${currentBazi.year.gan}${currentBazi.year.zhi}<br>
                    <small>${currentBazi.year.element}</small>
                </div>
                <div class="pillar">
                    <strong>月柱</strong><br>
                    ${currentBazi.month.gan}${currentBazi.month.zhi}<br>
                    <small>${currentBazi.month.element}</small>
                </div>
                <div class="pillar">
                    <strong>日柱</strong><br>
                    ${currentBazi.day.gan}${currentBazi.day.zhi}<br>
                    <small>${currentBazi.day.element}</small>
                </div>
                <div class="pillar">
                    <strong>时柱</strong><br>
                    ${currentBazi.time.gan}${currentBazi.time.zhi}<br>
                    <small>${currentBazi.time.element}</small>
                </div>
            </div>
        </div>

        <div class="wuxing-analysis">
            <h3>五行分析</h3>
            <div class="wuxing-chart">
                ${Object.entries(currentBazi.wuxing).map(([element, count]) => `
                    <div class="wuxing-item">
                        <span class="element-name">${element}</span>
                        <div class="element-bar">
                            <div class="element-fill" style="width: ${count * 20}%"></div>
                        </div>
                        <span class="element-count">${count}个</span>
                    </div>
                `).join('')}
            </div>
            <div class="wuxing-summary">
                <p><strong>用神：</strong>${currentBazi.yongShen.yongShen}（需要补充的五行）</p>
                <p><strong>忌神：</strong>${currentBazi.yongShen.jiShen}（需要避免的五行）</p>
                <p><strong>建议：</strong>${currentBazi.yongShen.suggestion}</p>
            </div>
        </div>

        <div class="naming-suggestions">
            <h3>取名建议</h3>
            <div class="suggestions-content">
                ${report.analysis.namingAdvice.map(advice => `<p>• ${advice}</p>`).join('')}
            </div>
        </div>
    `;

    baziSection.style.display = 'block';
}

// 获取字符池（带八字分析）
function getCharacterPoolWithBazi(gender, style, bazi) {
    let pool = [];

    // 根据性别获取基础字符
    if (gender === 'male') {
        pool = [...nameDatabase.maleCharacters];
    } else if (gender === 'female') {
        pool = [...nameDatabase.femaleCharacters];
    } else {
        pool = [...nameDatabase.neutralCharacters];
    }

    // 添加中性字符
    pool.push(...nameDatabase.neutralCharacters);

    // 重点添加用神五行字符
    const yongShen = bazi.yongShen.yongShen;
    if (yongShen && nameDatabase.elements[yongShen]) {
        const yongShenChars = nameDatabase.elements[yongShen].map(char => ({
            char: char,
            pinyin: 'temp',
            meaning: '用神补充',
            element: yongShen,
            score: 95
        }));
        pool.push(...yongShenChars);
    }

    // 根据风格调整权重
    const styleConfig = nameStyles[style];
    if (styleConfig.weights.bazi > 0.5) {
        // 八字风格，优先考虑五行平衡
        pool = pool.filter(char => {
            // 避免忌神五行
            return char.element !== bazi.yongShen.jiShen;
        });
    }

    return pool;
}

// 生成单个名字（带八字分析）
function generateSingleNameWithBazi(surname, nameLength, characterPool, zodiacInfo, style, bazi) {
    let name = surname;
    let score = 0;
    let meaning = '';
    let element = '';
    let pinyin = getPinyin(surname);
    let baziScore = 0;

    try {
        if (nameLength === 1) {
            // 单名
            const char = selectRandomCharacterWithBazi(characterPool, bazi);
            name += char.char;
            pinyin += ' ' + char.pinyin;
            meaning = char.meaning;
            element = char.element;
            score = char.score;
            baziScore = calculateBaziScore(char, bazi);
        } else if (nameLength === 2) {
            // 双名
            const char1 = selectRandomCharacterWithBazi(characterPool, bazi);
            let char2 = selectRandomCharacterWithBazi(characterPool, bazi);

            // 确保两个字符不同
            while (char2.char === char1.char) {
                char2 = selectRandomCharacterWithBazi(characterPool, bazi);
            }

            name += char1.char + char2.char;
            pinyin += ' ' + char1.pinyin + ' ' + char2.pinyin;
            meaning = `${char1.meaning}，${char2.meaning}`;
            element = char1.element + (char2.element !== char1.element ? '、' + char2.element : '');
            score = Math.round((char1.score + char2.score) / 2);
            baziScore = Math.round((calculateBaziScore(char1, bazi) + calculateBaziScore(char2, bazi)) / 2);

            // 检查音律
            if (checkPhonetics(char1.pinyin, char2.pinyin)) {
                score += 5;
                baziScore += 3;
            }
        } else if (nameLength === 3) {
            // 三字名
            const char1 = selectRandomCharacterWithBazi(characterPool, bazi);
            const char2 = selectRandomCharacterWithBazi(characterPool, bazi);
            const char3 = selectRandomCharacterWithBazi(characterPool, bazi);

            name += char1.char + char2.char + char3.char;
            pinyin += ' ' + char1.pinyin + ' ' + char2.pinyin + ' ' + char3.pinyin;
            meaning = `${char1.meaning}，${char2.meaning}，${char3.meaning}`;
            element = char1.element + '、' + char2.element + '、' + char3.element;
            score = Math.round((char1.score + char2.score + char3.score) / 3);
            baziScore = Math.round((calculateBaziScore(char1, bazi) + calculateBaziScore(char2, bazi) + calculateBaziScore(char3, bazi)) / 3);
        }

        // 考虑生肖加分
        if (zodiacInfo) {
            score += getZodiacBonus(name, zodiacInfo);
            baziScore += getZodiacBonus(name, zodiacInfo);
        }

        return {
            name: name,
            pinyin: pinyin.trim(),
            meaning: meaning,
            element: element,
            score: Math.min(score, 100),
            baziScore: Math.min(baziScore, 100),
            zodiac: zodiacInfo ? zodiacInfo.name : '',
            style: style,
            baziMatch: calculateBaziMatch(element, bazi)
        };
    } catch (error) {
        console.error('生成名字时出错:', error);
        return null;
    }
}

// 选择随机字符（带八字分析）
function selectRandomCharacterWithBazi(characterPool, bazi) {
    let availableChars = [...characterPool];
    const yongShen = bazi.yongShen.yongShen;

    // 优先选择用神五行字符
    if (yongShen) {
        const yongShenChars = characterPool.filter(char => char.element === yongShen);
        if (yongShenChars.length > 0 && Math.random() < 0.6) {
            availableChars = yongShenChars;
        }
    }

    // 按评分加权随机选择
    const totalScore = availableChars.reduce((sum, char) => sum + char.score, 0);
    let random = Math.random() * totalScore;

    for (const char of availableChars) {
        random -= char.score;
        if (random <= 0) {
            return char;
        }
    }

    return availableChars[0];
}

// 计算八字评分
function calculateBaziScore(char, bazi) {
    let score = char.score || 80;
    const yongShen = bazi.yongShen.yongShen;
    const jiShen = bazi.yongShen.jiShen;

    // 用神加分
    if (char.element === yongShen) {
        score += 20;
    }

    // 忌神减分
    if (char.element === jiShen) {
        score -= 15;
    }

    return Math.max(score, 0);
}

// 计算八字匹配度
function calculateBaziMatch(element, bazi) {
    const elements = element.split('、');
    const yongShen = bazi.yongShen.yongShen;
    let matchScore = 0;

    elements.forEach(el => {
        if (el === yongShen) {
            matchScore += 50;
        }
    });

    if (matchScore >= 50) return '极佳';
    if (matchScore >= 30) return '很好';
    if (matchScore >= 15) return '良好';
    return '一般';
}

// 生成单个名字
function generateSingleName(surname, nameLength, characterPool, zodiacInfo, style) {
    let name = surname;
    let score = 0;
    let meaning = '';
    let element = '';
    let pinyin = getPinyin(surname);

    try {
        if (nameLength === 1) {
            // 单名
            const char = selectRandomCharacter(characterPool, zodiacInfo);
            name += char.char;
            pinyin += ' ' + char.pinyin;
            meaning = char.meaning;
            element = char.element;
            score = char.score;
        } else if (nameLength === 2) {
            // 双名
            const char1 = selectRandomCharacter(characterPool, zodiacInfo);
            let char2 = selectRandomCharacter(characterPool, zodiacInfo);

            // 确保两个字符不同
            while (char2.char === char1.char) {
                char2 = selectRandomCharacter(characterPool, zodiacInfo);
            }

            name += char1.char + char2.char;
            pinyin += ' ' + char1.pinyin + ' ' + char2.pinyin;
            meaning = `${char1.meaning}，${char2.meaning}`;
            element = char1.element + (char2.element !== char1.element ? '、' + char2.element : '');
            score = Math.round((char1.score + char2.score) / 2);

            // 检查音律
            if (checkPhonetics(char1.pinyin, char2.pinyin)) {
                score += 5;
            }
        } else if (nameLength === 3) {
            // 三字名
            const char1 = selectRandomCharacter(characterPool, zodiacInfo);
            const char2 = selectRandomCharacter(characterPool, zodiacInfo);
            const char3 = selectRandomCharacter(characterPool, zodiacInfo);

            name += char1.char + char2.char + char3.char;
            pinyin += ' ' + char1.pinyin + ' ' + char2.pinyin + ' ' + char3.pinyin;
            meaning = `${char1.meaning}，${char2.meaning}，${char3.meaning}`;
            element = char1.element + '、' + char2.element + '、' + char3.element;
            score = Math.round((char1.score + char2.score + char3.score) / 3);
        }

        // 考虑生肖加分
        if (zodiacInfo) {
            score += getZodiacBonus(name, zodiacInfo);
        }

        return {
            name: name,
            pinyin: pinyin.trim(),
            meaning: meaning,
            element: element,
            score: Math.min(score, 100),
            zodiac: zodiacInfo ? zodiacInfo.name : '',
            style: style
        };
    } catch (error) {
        console.error('生成名字时出错:', error);
        return null;
    }
}

// 选择随机字符
function selectRandomCharacter(characterPool, zodiacInfo) {
    let availableChars = [...characterPool];

    // 根据生肖筛选
    if (zodiacInfo) {
        const zodiacChars = characterPool.filter(char =>
            char.element === zodiacInfo.element
        );
        if (zodiacChars.length > 0) {
            // 70%概率选择生肖匹配的字符
            if (Math.random() < 0.7) {
                availableChars = zodiacChars;
            }
        }
    }

    // 按评分加权随机选择
    const totalScore = availableChars.reduce((sum, char) => sum + char.score, 0);
    let random = Math.random() * totalScore;

    for (const char of availableChars) {
        random -= char.score;
        if (random <= 0) {
            return char;
        }
    }

    return availableChars[0];
}

// 获取拼音（简化版）
function getPinyin(hanzi) {
    const pinyinMap = {
        '李': 'lǐ', '王': 'wáng', '张': 'zhāng', '刘': 'liú', '陈': 'chén',
        '杨': 'yáng', '赵': 'zhào', '黄': 'huáng', '周': 'zhōu', '吴': 'wú',
        '徐': 'xú', '孙': 'sūn', '胡': 'hú', '朱': 'zhū', '高': 'gāo',
        '林': 'lín', '何': 'hé', '郭': 'guō', '马': 'mǎ', '罗': 'luó'
    };

    return pinyinMap[hanzi] || hanzi;
}

// 检查音律
function checkPhonetics(pinyin1, pinyin2) {
    // 简化的音律检查
    const initials1 = pinyin1.charAt(0);
    const initials2 = pinyin2.charAt(0);

    // 避免重复的声母
    if (initials1 === initials2) {
        return false;
    }

    // 检查避免的声母组合
    for (const badCombo of nameDatabase.phonetics.avoidCombinations) {
        if ((initials1 === badCombo[0] && initials2 === badCombo[1]) ||
            (initials1 === badCombo[1] && initials2 === badCombo[0])) {
            return false;
        }
    }

    return true;
}

// 获取生肖加分
function getZodiacBonus(name, zodiacInfo) {
    let bonus = 0;

    // 检查名字中是否包含生肖相关的字
    const zodiacChars = {
        '龙': ['龙', '隆', '珑'],
        '蛇': ['蛇', '卉', '芷'],
        '兔': ['兔', '菟', '逸'],
        '虎': ['虎', '琥', '彪'],
        '牛': ['牛', '牡', '妞'],
        '鼠': ['鼠', '硕', '曙']
    };

    const relevantChars = zodiacChars[zodiacInfo.name] || [];
    for (const char of name) {
        if (relevantChars.includes(char)) {
            bonus += 10;
        }
    }

    return bonus;
}

// 检查重复
function isDuplicate(names, newName) {
    return names.some(name => name.name === newName.name);
}

// 显示名字列表
function displayNames() {
    const resultsSection = document.getElementById('results');
    const nameList = document.getElementById('nameList');

    resultsSection.style.display = 'block';
    nameList.innerHTML = '';

    const startIndex = currentPageIndex * 8;
    const endIndex = startIndex + 8;
    const pageNames = currentNames.slice(startIndex, endIndex);

    pageNames.forEach((nameData, index) => {
        const nameCard = createNameCard(nameData, startIndex + index);
        nameList.appendChild(nameCard);
    });

    updatePagination();
}

// 创建名字卡片
function createNameCard(nameData, index) {
    const card = document.createElement('div');
    card.className = 'name-card';
    card.onclick = () => showNameDetail(nameData);

    const isFavorited = favorites.some(fav => fav.name === nameData.name);

    card.innerHTML = `
        <h3>${nameData.name}</h3>
        <div class="pinyin">${nameData.pinyin}</div>
        <div class="meaning">${nameData.meaning}</div>
        <div class="score-info">
            <div class="traditional-score">
                <span class="stars">${getStars(nameData.score)}</span>
                <span>${nameData.score}分</span>
            </div>
            ${nameData.baziScore ? `
            <div class="bazi-score">
                <span class="bazi-label">八字匹配：</span>
                <span class="bazi-value">${nameData.baziScore}分</span>
                <span class="bazi-match ${getBaziMatchClass(nameData.baziMatch)}">${nameData.baziMatch}</span>
            </div>
            ` : ''}
        </div>
        <div class="attributes">
            ${nameData.zodiac ? `<span class="zodiac">生肖：${nameData.zodiac}</span>` : ''}
            ${nameData.element ? `<span class="element">五行：${nameData.element}</span>` : ''}
        </div>
        <button class="favorite-btn ${isFavorited ? 'favorited' : ''}"
                onclick="toggleFavorite(event, '${nameData.name}')">
            ♥
        </button>
    `;

    return card;
}

// 获取八字匹配度样式类
function getBaziMatchClass(match) {
    switch (match) {
        case '极佳': return 'excellent';
        case '很好': return 'very-good';
        case '良好': return 'good';
        default: return 'average';
    }
}

// 获取星级评分
function getStars(score) {
    const fullStars = Math.floor(score / 20);
    const hasHalfStar = (score % 20) >= 10;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    return stars.padEnd(5, '☆');
}

// 更新分页信息
function updatePagination() {
    const totalPages = Math.ceil(currentNames.length / 8);
    document.getElementById('pageInfo').textContent = `第 ${currentPageIndex + 1} / ${totalPages} 页`;

    document.getElementById('prevPage').disabled = currentPageIndex === 0;
    document.getElementById('nextPage').disabled = currentPageIndex >= totalPages - 1;
}

// 切换页面
function changePage(direction) {
    const totalPages = Math.ceil(currentNames.length / 8);
    const newPage = currentPageIndex + direction;

    if (newPage >= 0 && newPage < totalPages) {
        currentPageIndex = newPage;
        displayNames();
    }
}

// 显示名字详情
function showNameDetail(nameData) {
    const modal = document.getElementById('nameModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2>${nameData.name}</h2>
        <div class="detail-info">
            <p><strong>拼音：</strong>${nameData.pinyin}</p>
            <p><strong>寓意：</strong>${nameData.meaning}</p>
            <p><strong>五行：</strong>${nameData.element || '无'}</p>
            <p><strong>评分：</strong>${nameData.score}分 ${getStars(nameData.score)}</p>
            ${nameData.zodiac ? `<p><strong>生肖：</strong>${nameData.zodiac}</p>` : ''}
            <p><strong>风格：</strong>${nameStyles[nameData.style].name}</p>
        </div>
        <div class="analysis">
            <h3>名字分析</h3>
            <p><strong>音律分析：</strong>${analyzePhonetics(nameData.name)}</p>
            <p><strong>寓意分析：</strong>${analyzeMeaning(nameData.meaning)}</p>
            <p><strong>五行分析：</strong>${analyzeElement(nameData.element)}</p>
        </div>
        <div class="actions">
            <button class="primary-btn" onclick="toggleFavorite(event, '${nameData.name}')">
                ${favorites.some(fav => fav.name === nameData.name) ? '取消收藏' : '收藏名字'}
            </button>
            <button class="secondary-btn" onclick="copyToClipboard('${nameData.name}')">复制名字</button>
        </div>
    `;

    modal.style.display = 'block';
}

// 音律分析
function analyzePhonetics(name) {
    const length = name.length;
    if (length === 2) return '单名，简洁有力';
    if (length === 3) return '双名，音律和谐';
    if (length === 4) return '三字名，层次丰富';
    return '名字长度适中';
}

// 寓意分析
function analyzeMeaning(meaning) {
    if (meaning.includes('智慧') || meaning.includes('聪明')) {
        return '寓意智慧聪颖，适合有学问的人';
    }
    if (meaning.includes('勇敢') || meaning.includes('坚强')) {
        return '寓意勇敢坚强，性格坚定';
    }
    if (meaning.includes('美丽') || meaning.includes('美好')) {
        return '寓意美丽美好，品德高尚';
    }
    return '寓意积极向上，充满正能量';
}

// 五行分析
function analyzeElement(element) {
    if (!element) return '无明显五行属性';

    const elements = element.split('、');
    const elementNames = {
        '金': '金属',
        '木': '木材',
        '水': '水源',
        '火': '火焰',
        '土': '土壤'
    };

    const analysis = elements.map(el => elementNames[el] || el).join('、');
    return `五行属${analysis}，属性均衡`;
}

// 关闭模态框
function closeModal() {
    document.getElementById('nameModal').style.display = 'none';
}

// 切换收藏
function toggleFavorite(event, name) {
    event.stopPropagation();

    const nameData = currentNames.find(n => n.name === name);
    if (!nameData) return;

    const existingIndex = favorites.findIndex(fav => fav.name === name);

    if (existingIndex >= 0) {
        favorites.splice(existingIndex, 1);
    } else {
        favorites.push({
            ...nameData,
            addedAt: new Date().toISOString()
        });
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));

    // 更新界面
    displayNames();
    loadFavorites();
}

// 加载收藏列表
function loadFavorites() {
    const favoritesList = document.getElementById('favoritesList');

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="empty-message">暂无收藏的名字</p>';
        return;
    }

    favoritesList.innerHTML = '';
    favorites.forEach(nameData => {
        const nameCard = createNameCard(nameData);
        favoritesList.appendChild(nameCard);
    });
}

// 复制到剪贴板
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('名字已复制到剪贴板');
    }).catch(() => {
        alert('复制失败，请手动复制');
    });
}

// 分享功能
function shareName(name) {
    if (navigator.share) {
        navigator.share({
            title: '推荐一个好名字',
            text: `我发现了一个好名字：${name}`,
            url: window.location.href
        });
    } else {
        copyToClipboard(name);
    }
}