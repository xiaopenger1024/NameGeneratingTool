// 八字计算核心算法
class BaziCalculator {
    constructor() {
        // 天干
        this.tianGan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
        // 地支
        this.diZhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
        // 时辰
        this.timeZhi = {
            '23-1': '子', '1-3': '丑', '3-5': '寅', '5-7': '卯',
            '7-9': '辰', '9-11': '巳', '11-13': '午', '13-15': '未',
            '15-17': '申', '17-19': '酉', '19-21': '戌', '21-23': '亥'
        };
        // 五行属性
        this.wuxing = {
            // 天干五行
            tianGan: {
                '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土',
                '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水'
            },
            // 地支五行
            diZhi: {
                '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土',
                '巳': '火', '午': '火', '未': '土', '申': '金', '酉': '金',
                '戌': '土', '亥': '水'
            }
        };
        // 节气表（用于月柱计算）
        this.solarTerms = {
            1: { start: [4, 20], name: '立春' },    // 2月4日左右立春
            2: { start: [3, 5], name: '惊蛰' },      // 3月5日左右惊蛰
            3: { start: [4, 4], name: '清明' },      // 4月4日左右清明
            4: { start: [5, 5], name: '立夏' },      // 5月5日左右立夏
            5: { start: [6, 5], name: '芒种' },      // 6月5日左右芒种
            6: { start: [7, 7], name: '小暑' },      // 7月7日左右小暑
            7: { start: [8, 7], name: '立秋' },      // 8月7日左右立秋
            8: { start: [9, 7], name: '白露' },      // 9月7日左右白露
            9: { start: [10, 8], name: '寒露' },     // 10月8日左右寒露
            10: { start: [11, 7], name: '立冬' },    // 11月7日左右立冬
            11: { start: [12, 7], name: '大雪' },    // 12月7日左右大雪
            12: { start: [1, 6], name: '小寒' }      // 1月6日左右小寒
        };
    }

    // 计算八字
    calculateBazi(year, month, day, hour) {
        // 先计算日柱
        const dayPillar = this.getDayPillar(year, month, day);

        const bazi = {
            year: this.getYearPillar(year),
            month: this.getMonthPillar(year, month, day),
            day: dayPillar,
            time: this.getTimePillar(hour, dayPillar.gan),
            birthday: { year, month, day, hour }
        };

        // 分析五行
        bazi.wuxing = this.analyzeWuxing(bazi);

        // 五行强弱（需要在确定用神之前计算）
        bazi.wuxingStrength = this.calculateWuxingStrength(bazi);

        // 确定用神
        bazi.yongShen = this.determineYongShen(bazi);

        // 十神分析
        bazi.shiShen = this.analyzeShiShen(bazi);

        return bazi;
    }

    // 获取年柱
    getYearPillar(year) {
        // 1900年是庚子年，以此为基准
        const baseYear = 1900;
        const baseGanIndex = 6; // 庚
        const baseZhiIndex = 0; // 子

        const yearDiff = year - baseYear;
        const ganIndex = (baseGanIndex + yearDiff) % 10;
        const zhiIndex = (baseZhiIndex + yearDiff) % 12;

        return {
            gan: this.tianGan[ganIndex],
            zhi: this.diZhi[zhiIndex],
            element: this.wuxing.tianGan[this.tianGan[ganIndex]]
        };
    }

    // 获取月柱
    getMonthPillar(year, month, day) {
        // 根据节气确定月建
        const monthPillar = this.getMonthBySolarTerms(year, month, day);

        // 年干决定月干
        const yearGan = this.getYearPillar(year).gan;
        const monthGan = this.getMonthGan(yearGan, monthPillar.number);

        return {
            gan: monthGan,
            zhi: monthPillar.zhi,
            element: this.wuxing.tianGan[monthGan],
            solarTerm: monthPillar.name
        };
    }

    // 根据节气确定月建
    getMonthBySolarTerms(year, month, day) {
        // 简化处理：按月份分配月建
        const monthZhi = ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
        const monthNames = ['立春', '惊蛰', '清明', '立夏', '芒种', '小暑', '立秋', '白露', '寒露', '立冬', '大雪', '小寒'];

        let monthNum = month - 1;
        if (month < 2) {
            monthNum += 12;
        }

        // 确保索引在范围内
        if (monthNum < 0 || monthNum > 11) {
            monthNum = 0;
        }

        return {
            number: monthNum + 1,
            zhi: monthZhi[monthNum],
            name: monthNames[monthNum]
        };
    }

    // 根据年干获取月干
    getMonthGan(yearGan, monthNum) {
        // 甲己之年丙作首
        // 乙庚之岁戊为头
        // 丙辛必定寻庚起
        // 丁壬壬位顺行流
        // 若问戊癸何方发，甲寅之上好追求

        const rules = {
            '甲': [3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4],  // 丙寅月起
            '乙': [5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6],  // 戊寅月起
            '丙': [7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8],  // 庚寅月起
            '丁': [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0],  // 壬寅月起
            '戊': [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2],  // 甲寅月起
            '己': [3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4],  // 丙寅月起
            '庚': [5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6],  // 戊寅月起
            '辛': [7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8],  // 庚寅月起
            '壬': [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0],  // 壬寅月起
            '癸': [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2]   // 甲寅月起
        };

        // 确保monthNum在有效范围内
        const adjustedMonthNum = Math.max(1, Math.min(12, monthNum));
        const ganIndex = rules[yearGan][adjustedMonthNum - 1];
        return this.tianGan[ganIndex];
    }

    // 获取日柱（简化算法）
    getDayPillar(year, month, day) {
        // 使用简化算法计算日柱
        const baseDate = new Date(1900, 0, 31); // 1900年1月31日为甲子日
        const targetDate = new Date(year, month - 1, day);

        const diffTime = targetDate - baseDate;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        // 确保索引为正数
        const ganIndex = ((diffDays % 10) + 10) % 10;
        const zhiIndex = ((diffDays % 12) + 12) % 12;

        return {
            gan: this.tianGan[ganIndex],
            zhi: this.diZhi[zhiIndex],
            element: this.wuxing.tianGan[this.tianGan[ganIndex]]
        };
    }

    // 获取时柱
    getTimePillar(hour, dayGan) {
        // 确定时辰地支
        let timeZhi = '';
        for (const [range, zhi] of Object.entries(this.timeZhi)) {
            const [start, end] = range.split('-').map(Number);
            if (hour >= start && hour < end) {
                timeZhi = zhi;
                break;
            }
        }

        // 根据日干确定时干
        const timeGan = this.getTimeGan(dayGan, timeZhi);

        return {
            gan: timeGan,
            zhi: timeZhi,
            element: this.wuxing.tianGan[timeGan]
        };
    }

    // 根据日干获取时干
    getTimeGan(dayGan, timeZhi) {
        const timeZhiIndex = this.diZhi.indexOf(timeZhi);

        if (timeZhiIndex === -1) {
            console.error('无效的时辰地支:', timeZhi);
            return '甲'; // 默认返回甲
        }

        const rules = {
            '甲': [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1],
            '乙': [2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3],
            '丙': [4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5],
            '丁': [6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7],
            '戊': [8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            '己': [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2],
            '庚': [3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4],
            '辛': [5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6],
            '壬': [7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8],
            '癸': [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
        };

        if (!rules[dayGan]) {
            console.error('无效的日干:', dayGan);
            return '甲'; // 默认返回甲
        }

        const ganIndex = rules[dayGan][timeZhiIndex];
        return this.tianGan[ganIndex];
    }

    // 分析五行
    analyzeWuxing(bazi) {
        const elements = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };

        // 统计四柱五行
        const pillars = [bazi.year, bazi.month, bazi.day, bazi.time];
        pillars.forEach(pillar => {
            elements[pillar.element]++;
            // 地支藏干也需要计算
            const cangGan = this.getCangGan(pillar.zhi);
            cangGan.forEach(gan => {
                elements[this.wuxing.tianGan[gan]]++;
            });
        });

        return elements;
    }

    // 获取地支藏干
    getCangGan(zhi) {
        const cangGanMap = {
            '子': ['癸'], '丑': ['己', '癸', '辛'], '寅': ['甲', '丙', '戊'],
            '卯': ['乙'], '辰': ['戊', '乙', '癸'], '巳': ['丙', '庚', '戊'],
            '午': ['丁', '己'], '未': ['己', '丁', '乙'], '申': ['庚', '壬', '戊'],
            '酉': ['辛'], '戌': ['戊', '辛', '丁'], '亥': ['壬', '甲']
        };
        return cangGanMap[zhi] || [];
    }

    // 计算五行强弱
    calculateWuxingStrength(bazi) {
        if (!bazi || !bazi.wuxing) {
            console.error('calculateWuxingStrength: 参数不完整', bazi);
            return {
                '金': { count: 1, percentage: 20, level: '相' },
                '木': { count: 1, percentage: 20, level: '相' },
                '水': { count: 1, percentage: 20, level: '相' },
                '火': { count: 1, percentage: 20, level: '相' },
                '土': { count: 1, percentage: 20, level: '相' }
            };
        }

        const wuxing = bazi.wuxing;
        const strength = {};

        // 根据数量计算相对强弱
        const total = Object.values(wuxing).reduce((sum, count) => sum + count, 0);

        // 避免除零错误
        if (total === 0) {
            return {
                '金': { count: 1, percentage: 20, level: '相' },
                '木': { count: 1, percentage: 20, level: '相' },
                '水': { count: 1, percentage: 20, level: '相' },
                '火': { count: 1, percentage: 20, level: '相' },
                '土': { count: 1, percentage: 20, level: '相' }
            };
        }

        for (const [element, count] of Object.entries(wuxing)) {
            const percentage = (count / total) * 100;
            let level = '平衡';

            if (percentage >= 30) level = '旺';
            else if (percentage >= 20) level = '相';
            else if (percentage >= 10) level = '休';
            else if (percentage >= 5) level = '囚';
            else level = '死';

            strength[element] = {
                count: count,
                percentage: percentage,
                level: level
            };
        }

        return strength;
    }

    // 确定用神
    determineYongShen(bazi) {
        if (!bazi || !bazi.wuxing || !bazi.wuxingStrength) {
            console.error('determineYongShen: 参数不完整', bazi);
            return {
                yongShen: '木',
                jiShen: '金',
                suggestion: '五行平衡，可自由选择名字'
            };
        }

        const wuxing = bazi.wuxing;
        const strength = bazi.wuxingStrength;

        // 找出最弱的五行作为用神
        let weakestElement = null;
        let lowestPercentage = 100;

        for (const [element, data] of Object.entries(strength)) {
            if (data && typeof data.percentage === 'number' && data.percentage < lowestPercentage) {
                lowestPercentage = data.percentage;
                weakestElement = element;
            }
        }

        // 找出最强的五行作为忌神
        let strongestElement = null;
        let highestPercentage = 0;

        for (const [element, data] of Object.entries(strength)) {
            if (data && typeof data.percentage === 'number' && data.percentage > highestPercentage) {
                highestPercentage = data.percentage;
                strongestElement = element;
            }
        }

        // 如果没有找到合适的用神或忌神，使用默认值
        if (!weakestElement) weakestElement = '木';
        if (!strongestElement) strongestElement = '金';

        return {
            yongShen: weakestElement,
            jiShen: strongestElement,
            suggestion: this.getYongShenSuggestion(weakestElement, strongestElement)
        };
    }

    // 获取用神建议
    getYongShenSuggestion(yongShen, jiShen) {
        const suggestions = {
            '金': '金属性不足，建议补充金属性名字，如：钢、铭、锐、钰、钧等',
            '木': '木属性不足，建议补充木属性名字，如：林、森、柏、松、梅等',
            '水': '水属性不足，建议补充水属性名字，如：海、洋、江、河、泉等',
            '火': '火属性不足，建议补充火属性名字，如：炎、煜、炫、烽、熠等',
            '土': '土属性不足，建议补充土属性名字，如：坤、城、培、基、田等'
        };

        return suggestions[yongShen] || '五行平衡，可自由选择名字';
    }

    // 十神分析
    analyzeShiShen(bazi) {
        const dayGan = bazi.day.gan;
        const shiShen = {};

        // 分析年柱
        shiShen.year = this.getShiShenRelation(dayGan, bazi.year.gan);
        // 分析月柱
        shiShen.month = this.getShiShenRelation(dayGan, bazi.month.gan);
        // 分析时柱
        shiShen.time = this.getShiShenRelation(dayGan, bazi.time.gan);

        return shiShen;
    }

    // 获取十神关系
    getShiShenRelation(dayGan, otherGan) {
        // 这里简化处理，实际需要根据阴阳五行复杂计算
        const relations = {
            '同我': '比肩',
            '生我': '印星',
            '我生': '食神',
            '克我': '官星',
            '我克': '财星'
        };

        // 简化判断
        if (dayGan === otherGan) return '比肩';

        const dayElement = this.wuxing.tianGan[dayGan];
        const otherElement = this.wuxing.tianGan[otherGan];

        if (dayElement === otherElement) return '比肩';

        // 五行生克关系
        const shengKe = {
            '金': ['生水', '克木'],
            '木': ['生火', '克土'],
            '水': ['生木', '克火'],
            '火': ['生土', '克金'],
            '土': ['生金', '克水']
        };

        return '正官'; // 简化返回
    }

    // 生成八字分析报告
    generateReport(bazi) {
        const report = {
            bazi: `${bazi.year.gan}${bazi.year.zhi} ${bazi.month.gan}${bazi.month.zhi} ${bazi.day.gan}${bazi.day.zhi} ${bazi.time.gan}${bazi.time.zhi}`,
            wuxing: bazi.wuxing,
            strength: bazi.wuxingStrength,
            yongShen: bazi.yongShen,
            analysis: {
                summary: this.generateSummary(bazi),
                suggestions: this.generateSuggestions(bazi),
                namingAdvice: this.generateNamingAdvice(bazi)
            }
        };

        return report;
    }

    // 生成八字总结
    generateSummary(bazi) {
        const strength = bazi.wuxingStrength;
        const yongShen = bazi.yongShen;

        let summary = `您的八字为：${bazi.year.gan}${bazi.year.zhi} ${bazi.month.gan}${bazi.month.zhi} ${bazi.day.gan}${bazi.day.zhi} ${bazi.time.gan}${bazi.time.zhi}。\n\n`;
        summary += `五行分布：金${strength.金.count}个，木${strength.木.count}个，水${strength.水.count}个，火${strength.火.count}个，土${strength.土.count}个。\n`;
        summary += `用神为${yongShen.yongShen}，忌神为${yongShen.jiShen}。\n`;

        return summary;
    }

    // 生成建议
    generateSuggestions(bazi) {
        const yongShen = bazi.yongShen.yongShen;
        const suggestions = [];

        suggestions.push(`建议选择属${yongShen}的名字来平衡五行`);
        suggestions.push(`避免使用与忌神${bazi.yongShen.jiShen}相冲的字`);
        suggestions.push(`考虑音律和谐，避免生僻字`);

        return suggestions;
    }

    // 生成取名建议
    generateNamingAdvice(bazi) {
        const yongShen = bazi.yongShen.yongShen;
        const advice = [];

        const elementChars = {
            '金': ['钢', '铭', '锐', '钰', '钧', '铃', '锦', '铿'],
            '木': ['林', '森', '柏', '松', '梅', '柳', '桃', '杨'],
            '水': ['海', '洋', '江', '河', '湖', '泉', '溪', '清'],
            '火': ['炎', '煜', '炫', '烽', '熠', '熙', '烨', '烁'],
            '土': ['坤', '城', '培', '基', '堂', '园', '田', '地']
        };

        if (elementChars[yongShen]) {
            advice.push(`推荐${yongShen}属性字：${elementChars[yongShen].join('、')}`);
        }

        return advice;
    }
}

// 导出八字计算器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BaziCalculator;
} else {
    window.BaziCalculator = BaziCalculator;
}