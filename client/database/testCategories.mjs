import { getRandomCategories } from './categories.mjs';

async function testCategories() {
    console.log('Testing CAtegories');

    try {
        const categories = await getRandomCategories();

        console.log("Found categories: ", categories);

        if (!Array.isArray(categories)) {
            throw new Error('ERROR: There should be an array of categories.');
        }

        if (categories.length === 0) {
            throw new Error('No categories were returned unfortch :(');
        }

        for (const category of categories) {
            if (!category.theme || category.item === undefined) {
                throw new Error(
                    'A category is missing its theme or item somehow...'
                );
            }

            console.log(`${category.theme}: ${category.item}`);
        }

        console.log('SUCCESS The categories were validated! YIPPEE');
    } catch (error) {
        console.error('FAILED: Could not fetch any categories :(');
        console.error(error);
    }
}

testCategories();
