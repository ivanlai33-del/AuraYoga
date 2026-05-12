
import { CLASS_CATEGORIES, MARKETING_COPIES, ABOUT_VARIANTS, CONTACT_INTRO_VARIANTS } from '../constants.ts'; // Node might complain about .ts import, need to handle or mock constants in file
// Actually, constants.ts has types. We should just mock the data in this JS file to avoid compilation issues.

const MARKETING_COPIES_MOCK = [
  { headline: "晨曦光譜 (Solar Spectrum)", subline: "..." },
  { headline: "極簡幾何 (Minimalist Geometry)", subline: "..." },
  { headline: "流體雕塑 (Fluid Sculpture)", subline: "..." },
  { headline: "雲端漫步 (Cloud Walk)", subline: "..." },
  { headline: "深海沈澱 (Deep Ocean)", subline: "..." }
];
const ABOUT_VARIANTS_MOCK = [{},{},{},{},{}];
const CONTACT_INTRO_VARIANTS_MOCK = [{},{},{},{},{}];

console.log("STARTING TEST PERSONA SCRIPT (JS)...");

const testGeneratePersona = (tags) => {
    console.log(`Testing tags: [${tags.join(', ')}]`);

    const isFire = tags.some(t => t.includes('火') || t.includes('熱') || t.includes('陽') || t.includes('牡羊') || t.includes('獅子') || t.includes('流動') || t.includes('汗水') || t.includes('挑戰') || t.includes('強韌') || t.includes('力量'));
    const isPrecise = tags.some(t => t.includes('準') || t.includes('細') || t.includes('處女') || t.includes('艾揚格') || t.includes('正位') || t.includes('醫療') || t.includes('平衡') || t.includes('經典') || t.includes('矯正') || t.includes('科學'));
    const isEfficiency = tags.some(t => t.includes('ENTJ') || t.includes('效') || t.includes('邏輯') || t.includes('核心') || t.includes('皮拉提斯') || t.includes('器械') || t.includes('質感') || t.includes('阻力') || t.includes('爆發力'));
    const isHeal = tags.some(t => t.includes('癒') || t.includes('水') || t.includes('慢') || t.includes('舒') || t.includes('陰') || t.includes('經絡') || t.includes('放鬆') || t.includes('深層'));
    const isAerial = tags.some(t => t.includes('空') || t.includes('飛') || t.includes('夢幻') || t.includes('美感') || t.includes('輕盈'));

    console.log(`Detected Categories: Fire=${isFire}, Precise=${isPrecise}, Efficiency=${isEfficiency}, Heal=${isHeal}, Aerial=${isAerial}`);

    let variants = [...MARKETING_COPIES_MOCK.slice(0, 5)].map((m, i) => ({
        id: i,
        hero: MARKETING_COPIES_MOCK[i],
        about: ABOUT_VARIANTS_MOCK[i],
        contactIntro: CONTACT_INTRO_VARIANTS_MOCK[i]
    }));

    let selectedVariantName = "Default";

    if (isFire) {
        variants = [variants[0], variants[3], ...variants.slice(1, 3), variants[4]];
        selectedVariantName = "Fire/Energy (Variant 0)";
    } else if (isPrecise) {
        variants = [variants[1], variants[4], variants[0], variants[2], variants[3]];
        selectedVariantName = "Precise/Alignment (Variant 1)";
    } else if (isEfficiency) {
        variants = [variants[2], variants[1], variants[0], variants[3], variants[4]];
        selectedVariantName = "Efficiency/Pilates (Variant 2)";
    } else if (isAerial) {
        variants = [variants[3], variants[0], variants[1], variants[2], variants[4]];
        selectedVariantName = "Aerial/Flow (Variant 3)";
    } else if (isHeal) {
         variants = [variants[4], variants[3], variants[1], variants[0], variants[2]];
         selectedVariantName = "Heal (Variant 4)";
    }

    console.log(`Selected Top Variant Strategy: ${selectedVariantName}`);
    console.log(`Top Headline: ${variants[0].hero.headline}`);
    console.log('---');
}

// Test Cases
testGeneratePersona(['#活力', '#汗水', '#流動']); // Should map to Fire
testGeneratePersona(['#正位', '#經典', '#平衡']); // Should map to Precise
testGeneratePersona(['#皮拉提斯', '#核心', '#效率']); // Should map to Efficiency
testGeneratePersona(['#空中', '#美感', '#輕盈']); // Should map to Aerial
testGeneratePersona(['#陰瑜珈', '#放鬆', '#舒緩']); // Should map to Heal
