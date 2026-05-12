
console.log("STARTING TEST PERSONA SCRIPT...");
import { CLASS_CATEGORIES, MARKETING_COPIES, ABOUT_VARIANTS, CONTACT_INTRO_VARIANTS } from '../constants';

// Mocking the generatePersona logic from DataContext.tsx for testing purposes
// We duplicate the logic here because importing from DataContext might bring in React dependencies which are hard to run in a standalone script without a DOM.
const testGeneratePersona = (tags: string[]) => {
    console.log(`Testing tags: [${tags.join(', ')}]`);

    const isFire = tags.some(t => t.includes('火') || t.includes('熱') || t.includes('陽') || t.includes('牡羊') || t.includes('獅子') || t.includes('流動') || t.includes('汗水') || t.includes('挑戰') || t.includes('強韌') || t.includes('力量'));
    const isPrecise = tags.some(t => t.includes('準') || t.includes('細') || t.includes('處女') || t.includes('艾揚格') || t.includes('正位') || t.includes('醫療') || t.includes('平衡') || t.includes('經典') || t.includes('矯正') || t.includes('科學'));
    const isEfficiency = tags.some(t => t.includes('ENTJ') || t.includes('效') || t.includes('邏輯') || t.includes('核心') || t.includes('皮拉提斯') || t.includes('器械') || t.includes('質感') || t.includes('阻力') || t.includes('爆發力'));
    const isHeal = tags.some(t => t.includes('癒') || t.includes('水') || t.includes('慢') || t.includes('舒') || t.includes('陰') || t.includes('經絡') || t.includes('放鬆') || t.includes('深層'));
    const isAerial = tags.some(t => t.includes('空') || t.includes('飛') || t.includes('夢幻') || t.includes('美感') || t.includes('輕盈'));

    console.log(`Detected Categories: Fire=${isFire}, Precise=${isPrecise}, Efficiency=${isEfficiency}, Heal=${isHeal}, Aerial=${isAerial}`);

    let variants = [...MARKETING_COPIES.slice(0, 5)].map((m, i) => ({
        id: i,
        hero: MARKETING_COPIES[i],
        about: ABOUT_VARIANTS[i],
        contactIntro: CONTACT_INTRO_VARIANTS[i]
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
        // Logic inferred from DataContext implicitly falling through or setting specific theme
        // In DataContext, isHeal sets theme to lavender, but doesn't explicitly reorder variants in the 'if/else if' chain for variants?
        // Waiting... checking DataContext code again... 
        // logic: isFire -> isPrecise -> isEfficiency -> isAerial. 
        // isHeal is calculated but NOT used in the variant reordering if-else chain in the viewed code!
        // It IS used for theme setting though.
        selectedVariantName = "Heal (Theme change only, default variant order)";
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
testGeneratePersona(['#陰瑜珈', '#放鬆', '#舒緩']); // Should map to Heal (check variant behavior)
