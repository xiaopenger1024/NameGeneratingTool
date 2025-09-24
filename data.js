// 中文名字数据库
const nameDatabase = {
    // 常见姓氏
    surnames: [
        '李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴',
        '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗',
        '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧',
        '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕',
        '苏', '卢', '蒋', '蔡', '贾', '丁', '魏', '薛', '叶', '阎',
        '余', '潘', '杜', '戴', '夏', '钟', '汪', '田', '范', '石',
        '姚', '谭', '廖', '邹', '熊', '金', '陆', '郝', '孔', '白',
        '崔', '康', '毛', '邱', '秦', '江', '史', '顾', '侯', '邵',
        '孟', '龙', '万', '段', '雷', '钱', '汤', '尹', '黎', '易',
        '常', '武', '乔', '贺', '赖', '龚', '文', '庞', '樊', '兰',
        '殷', '施', '陶', '洪', '翟', '安', '颜', '倪', '严', '牛',
        '温', '芦', '季', '俞', '章', '鲁', '葛', '伍', '韦', '申',
        '尤', '毕', '聂', '丛', '焦', '向', '柳', '邢', '路', '岳',
        '齐', '沿', '梅', '莫', '庄', '辛', '管', '祝', '左', '涂',
        '谷', '祁', '时', '舒', '耿', '牟', '牛', '路', '岳', '齐'
    ],

    // 生肖信息
    zodiac: {
        '2024': { name: '龙', element: '土', traits: ['权威', '自信', '成功'] },
        '2025': { name: '蛇', element: '火', traits: ['智慧', '神秘', '优雅'] },
        '2023': { name: '兔', element: '木', traits: ['温和', '优雅', '善良'] },
        '2022': { name: '虎', element: '木', traits: ['勇敢', '威严', '力量'] },
        '2021': { name: '牛', element: '土', traits: ['勤劳', '稳重', '忠诚'] },
        '2020': { name: '鼠', element: '水', traits: ['聪明', '机敏', '灵活'] }
    },

    // 五行属性 - 扩展版
    elements: {
        '金': [
            '锐', '铭', '钧', '钢', '锋', '铃', '锦', '钰', '铭', '铿',
            '铄', '铮', '铿', '钧', '钰', '钏', '铉', '铭', '锐', '铮',
            '锦', '钰', '铿', '铭', '锐', '钧', '钢', '锋', '钏', '铉',
            '锴', '锟', '锷', '锵', '锲', '锴', '锶', '锷', '锵', '锲',
            '鉴', '鑫', '镒', '镌', '镏', '镐', '镒', '镏', '镐', '钰'
        ],
        '木': [
            '林', '森', '柏', '松', '梅', '柳', '桃', '李', '杨', '桦',
            '槐', '榕', '榕', '檀', '桂', '槟', '槟', '榕', '檀', '桂',
            '栋', '梁', '材', '枫', '榆', '楠', '桉', '梧', '桐', '椿',
            '樱', '桃', '李', '杏', '梨', '橙', '橘', '柚', '柑', '橙',
            '荣', '华', '茂', '菁', '萱', '薇', '芷', '若', '茗', '蕾'
        ],
        '水': [
            '海', '洋', '江', '河', '湖', '泉', '溪', '涧', '泽', '清',
            '沛', '浩', '瀚', '滔', '涌', '润', '泽', '淳', '涵', '溥',
            '渊', '潭', '汀', '洲', '渚', '汕', '沂', '汾', '沁', '沅',
            '沐', '沛', '泓', '洁', '洪', '洲', '济', '洋', '津', '洺',
            '涛', '润', '涵', '淳', '潇', '湘', '湛', '澄', '洁', '沛'
        ],
        '火': [
            '炎', '煜', '炫', '烽', '熠', '熙', '烨', '烁', '焕', '炽',
            '炫', '烨', '煜', '熠', '煊', '煊', '熠', '煜', '炫', '烨',
            '照', '煦', '熹', '燃', '熊', '烈', '烽', '炜', '炫', '烨',
            '晨', '曦', '阳', '明', '朗', '旭', '旦', '晟', '昊', '昶',
            '夏', '炎', '烨', '煜', '熙', '熠', '炫', '烨', '煜', '熠'
        ],
        '土': [
            '坤', '城', '培', '基', '堂', '园', '田', '地', '垚', '坦',
            '垣', '坦', '坷', '坪', '垌', '垓', '垣', '垓', '垚', '坦',
            '堂', '塔', '墩', '增', '墨', '壁', '垒', '壹', '壹', '壹',
            '坚', '均', '坦', '坤', '城', '垣', '堂', '塔', '墩', '增',
            '培', '基', '堂', '园', '田', '地', '垚', '坦', '坷', '坪'
        ]
    },

    // 男孩名字字符
    maleCharacters: [
        { char: '浩', pinyin: 'hào', meaning: '浩大，广阔', element: '水', score: 95 },
        { char: '然', pinyin: 'rán', meaning: '自然，坦然', element: '火', score: 92 },
        { char: '宇', pinyin: 'yǔ', meaning: '宇宙，宽广', element: '土', score: 94 },
        { char: '轩', pinyin: 'xuān', meaning: '高大，气度不凡', element: '土', score: 93 },
        { char: '睿', pinyin: 'ruì', meaning: '聪明，睿智', element: '金', score: 96 },
        { char: '杰', pinyin: 'jié', meaning: '杰出，卓越', element: '木', score: 91 },
        { char: '博', pinyin: 'bó', meaning: '博学，宽广', element: '水', score: 90 },
        { char: '文', pinyin: 'wén', meaning: '文雅，文化', element: '水', score: 88 },
        { char: '明', pinyin: 'míng', meaning: '明亮，明智', element: '火', score: 89 },
        { char: '思', pinyin: 'sī', meaning: '思考，思想', element: '金', score: 87 },
        { char: '俊', pinyin: 'jùn', meaning: '英俊，才智出众', element: '火', score: 92 },
        { char: '泽', pinyin: 'zé', meaning: '恩泽，光泽', element: '水', score: 94 },
        { char: '晨', pinyin: 'chén', meaning: '早晨，希望', element: '火', score: 90 },
        { char: '子', pinyin: 'zǐ', meaning: '君子，有学问的人', element: '水', score: 85 },
        { char: '天', pinyin: 'tiān', meaning: '天空，广阔', element: '火', score: 88 },
        { char: '奕', pinyin: 'yì', meaning: '光明，盛大', element: '木', score: 86 },
        { char: '玮', pinyin: 'wěi', meaning: '美玉，珍贵', element: '土', score: 87 },
        { char: '一', pinyin: 'yī', meaning: '第一，专一', element: '土', score: 84 },
        { char: '阳', pinyin: 'yáng', meaning: '阳光，积极', element: '土', score: 89 },
        { char: '宇航', pinyin: 'yǔ háng', meaning: '宇宙航行，志向远大', element: '土水', score: 95 }
    ],

    // 女孩名字字符
    femaleCharacters: [
        { char: '雨', pinyin: 'yǔ', meaning: '雨水，温柔', element: '水', score: 94 },
        { char: '欣', pinyin: 'xīn', meaning: '欣喜，愉快', element: '木', score: 92 },
        { char: '悦', pinyin: 'yuè', meaning: '喜悦，愉快', element: '金', score: 93 },
        { char: '诗', pinyin: 'shī', meaning: '诗歌，文雅', element: '金', score: 95 },
        { char: '梦', pinyin: 'mèng', meaning: '梦想，美好', element: '木', score: 90 },
        { char: '琪', pinyin: 'qí', meaning: '美玉，珍贵', element: '木', score: 91 },
        { char: '语', pinyin: 'yǔ', meaning: '语言，表达', element: '木', score: 88 },
        { char: '涵', pinyin: 'hán', meaning: '涵养，包容', element: '水', score: 93 },
        { char: '雅', pinyin: 'yǎ', meaning: '雅致，文雅', element: '木', score: 94 },
        { char: '静', pinyin: 'jìng', meaning: '安静，文静', element: '金', score: 89 },
        { char: '怡', pinyin: 'yí', meaning: '愉快，和悦', element: '土', score: 90 },
        { char: '乐', pinyin: 'lè', meaning: '快乐，乐观', element: '火', score: 87 },
        { char: '妍', pinyin: 'yán', meaning: '美丽，美好', element: '水', score: 91 },
        { char: '茜', pinyin: 'qiàn', meaning: '红色，美丽', element: '木', score: 88 },
        { char: '菲', pinyin: 'fēi', meaning: '芳香，美好', element: '木', score: 86 },
        { char: '琳', pinyin: 'lín', meaning: '美玉，珍贵', element: '木', score: 89 },
        { char: '彤', pinyin: 'tóng', meaning: '红色，热烈', element: '火', score: 87 },
        { char: '紫', pinyin: 'zǐ', meaning: '紫色，高贵', element: '金', score: 88 },
        { char: '安', pinyin: 'ān', meaning: '平安，安静', element: '土', score: 85 },
        { char: '馨', pinyin: 'xīn', meaning: '芳香，温馨', element: '金', score: 92 }
    ],

    // 中性名字字符
    neutralCharacters: [
        { char: '安', pinyin: 'ān', meaning: '平安，安全', element: '土', score: 88 },
        { char: '平', pinyin: 'píng', meaning: '平安，平和', element: '水', score: 86 },
        { char: '和', pinyin: 'hé', meaning: '和谐，温和', element: '水', score: 87 },
        { char: '乐', pinyin: 'lè', meaning: '快乐，乐观', element: '火', score: 89 },
        { char: '书', pinyin: 'shū', meaning: '书籍，学问', element: '金', score: 90 },
        { char: '心', pinyin: 'xīn', meaning: '心灵，中心', element: '火', score: 85 },
        { char: '言', pinyin: 'yán', meaning: '言语，表达', element: '木', score: 84 },
        { char: '行', pinyin: 'xíng', meaning: '行动，品行', element: '水', score: 86 },
        { char: '知', pinyin: 'zhī', meaning: '知识，智慧', element: '火', score: 88 },
        { char: '若', pinyin: 'ruò', meaning: '如果，如同', element: '木', score: 87 }
    ],

    // 诗词取名
    poeticNames: [
        {
            name: '清扬',
            pinyin: 'qīng yáng',
            source: '诗经·郑风·野有蔓草',
            original: '有美一人，清扬婉兮。',
            meaning: '形容女子眉目清秀，神情婉约',
            gender: 'female',
            score: 96
        },
        {
            name: '思远',
            pinyin: 'sī yuǎn',
            source: '诗经·小雅·出车',
            original: '召彼仆夫，谓之载矣。王事靡盬，不能艺稷黍。父母何怙？悠悠苍天！曷其有所？',
            meaning: '思虑深远，志向高远',
            gender: 'male',
            score: 94
        },
        {
            name: '子衿',
            pinyin: 'zǐ jīn',
            source: '诗经·郑风·子衿',
            original: '青青子衿，悠悠我心。',
            meaning: '指学子或有才学的人',
            gender: 'neutral',
            score: 95
        },
        {
            name: '如月',
            pinyin: 'rú yuè',
            source: '诗经·陈风·月出',
            original: '月出皎兮，佼人僚兮。舒窈纠兮，劳心悄兮。',
            meaning: '如同明月般皎洁美好',
            gender: 'female',
            score: 93
        },
        {
            name: '风华',
            pinyin: 'fēng huá',
            source: '现代诗词意境',
            original: '风华正茂',
            meaning: '风采才华正盛',
            gender: 'male',
            score: 92
        }
    ],

    // 寓意分类
    meanings: {
        '智慧': ['睿', '智', '慧', '哲', '思', '学', '知', '识'],
        '勇敢': ['勇', '敢', '毅', '武', '刚', '强', '壮', '威'],
        '善良': ['善', '良', '慈', '和', '柔', '温', '惠', '仁'],
        '美丽': ['美', '丽', '妍', '妙', '婷', '秀', '雅', '芳'],
        '成功': ['成', '功', '达', '胜', '利', '荣', '华', '耀'],
        '平安': ['安', '平', '宁', '静', '和', '顺', '泰', '祥']
    },

    // 音律规则
    phonetics: {
        // 避免的声母组合
        avoidCombinations: [
            ['zh', 'j'], ['ch', 'q'], ['sh', 'x'], ['z', 'j'],
            ['c', 'q'], ['s', 'x'], ['f', 'h'], ['b', 'p']
        ],
        // 避免的谐音
        avoidHomophones: [
            '死', '输', '病', '痛', '穷', '败', '丧', '灾',
            '鬼', '怪', '凶', '恶', '毒', '害', '仇', '恨'
        ]
    }
};

// 取名风格配置
const nameStyles = {
    'balanced': {
        name: '平衡风格',
        description: '平衡传统与现代，适合大多数家庭',
        weights: {
            traditional: 0.4,
            modern: 0.4,
            poetic: 0.2
        }
    },
    'traditional': {
        name: '传统经典',
        description: '注重传统文化内涵和寓意',
        weights: {
            traditional: 0.7,
            modern: 0.1,
            poetic: 0.2
        }
    },
    'modern': {
        name: '现代简约',
        description: '时尚现代，朗朗上口',
        weights: {
            traditional: 0.2,
            modern: 0.6,
            poetic: 0.2
        }
    },
    'poetic': {
        name: '诗词雅致',
        description: '从古诗词中提取，文化底蕴深厚',
        weights: {
            traditional: 0.3,
            modern: 0.1,
            poetic: 0.6
        }
    },
    'lucky': {
        name: '吉祥如意',
        description: '注重吉祥寓意和好运',
        weights: {
            traditional: 0.5,
            modern: 0.2,
            poetic: 0.3,
            bazi: 0.9
        }
    },
    'bazi': {
        name: '八字专用',
        description: '严格按照八字分析推荐，五行平衡',
        weights: {
            traditional: 0.3,
            modern: 0.1,
            poetic: 0.2,
            bazi: 1.0
        }
    }
};

// 八字用神配置
const baziConfig = {
    // 五行相生
    xiangSheng: {
        '金': '生水',
        '木': '生火',
        '水': '生木',
        '火': '生土',
        '土': '生金'
    },
    // 五行相克
    xiangKe: {
        '金': '克木',
        '木': '克土',
        '水': '克火',
        '火': '克金',
        '土': '克水'
    },
    // 五行特性
    characteristics: {
        '金': '主义理、刚毅、果断、坚强',
        '木': '主仁慈、成长、创造、发展',
        '水': '主智慧、沟通、流动、适应',
        '火': '主礼仪、热情、活力、光明',
        '土': '主诚信、稳重、包容、承载'
    }
};

// 三才五格配置
const sanCaiWuGe = {
    // 天格数理
    tianGe: {
        1: '吉', 2: '凶', 3: '吉', 4: '凶', 5: '吉', 6: '吉', 7: '吉', 8: '吉', 9: '凶', 10: '凶',
        11: '吉', 12: '凶', 13: '吉', 14: '凶', 15: '吉', 16: '吉', 17: '吉', 18: '吉', 19: '凶', 20: '凶'
    },
    // 人格数理
    renGe: {
        1: '吉', 2: '凶', 3: '吉', 4: '凶', 5: '吉', 6: '吉', 7: '吉', 8: '吉', 9: '凶', 10: '凶',
        11: '吉', 12: '凶', 13: '吉', 14: '凶', 15: '吉', 16: '吉', 17: '吉', 18: '吉', 19: '凶', 20: '凶'
    },
    // 地格数理
    diGe: {
        1: '吉', 2: '凶', 3: '吉', 4: '凶', 5: '吉', 6: '吉', 7: '吉', 8: '吉', 9: '凶', 10: '凶',
        11: '吉', 12: '凶', 13: '吉', 14: '凶', 15: '吉', 16: '吉', 17: '吉', 18: '吉', 19: '凶', 20: '凶'
    },
    // 总格数理
    zongGe: {
        1: '吉', 2: '凶', 3: '吉', 4: '凶', 5: '吉', 6: '吉', 7: '吉', 8: '吉', 9: '凶', 10: '凶',
        11: '吉', 12: '凶', 13: '吉', 14: '凶', 15: '吉', 16: '吉', 17: '吉', 18: '吉', 19: '凶', 20: '凶'
    },
    // 外格数理
    waiGe: {
        1: '吉', 2: '凶', 3: '吉', 4: '凶', 5: '吉', 6: '吉', 7: '吉', 8: '吉', 9: '凶', 10: '凶',
        11: '吉', 12: '凶', 13: '吉', 14: '凶', 15: '吉', 16: '吉', 17: '吉', 18: '吉', 19: '凶', 20: '凶'
    }
};

// 十神配置
const shiShen = {
    '比肩': '同性同五行，主朋友、同事、竞争',
    '劫财': '异性同五行，主朋友、合作、破财',
    '食神': '同性我生，主才华、享乐、口福',
    '伤官': '异性我生，主才华、叛逆、艺术',
    '正财': '异性我克，主财富、稳健、保守',
    '偏财': '同性我克，主财富、投机、社交',
    '正官': '异性克我，主事业、地位、约束',
    '偏官': '同性克我，主事业、压力、变动',
    '正印': '异性生我，主学习、智慧、保护',
    '偏印': '同性生我，主学习、神秘、孤独'
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { nameDatabase, nameStyles, baziConfig, sanCaiWuGe, shiShen };
}