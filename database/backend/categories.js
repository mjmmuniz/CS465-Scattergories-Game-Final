export async function getRandomCategories() {
    const response = await fetch("http://localhost:3000/categories");

    if (!response.ok) {
        throw new Error("Failed to fetch categories");
    }

    const categories = await response.json();
    const themes = categories[0];

    const randomCategories = [];

    for (const theme in themes) {
        if (theme === "_id") continue;

        const items = themes[theme];

        if (Array.isArray(items) && items.length > 0) {
            const randomItem =
                items[Math.floor(Math.random() * items.length)];

            randomCategories.push({
                theme,
                item: randomItem
            });
        }
    }

    return randomCategories;
}

