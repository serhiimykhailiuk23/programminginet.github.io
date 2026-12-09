
const categories = {
    fruits: [
        "apple",
        "pineapple",
        "apricot",
        "pear",
        "lemon"
    ],

    vegetables: [
        "potatoes",
        "beetroot",
        "carrots",
        "pear"
    ]
};

const tree = document.getElementById("tree");

function createTree(data, container) {
    for (const category in data) {
        const listItem = document.createElement("li");

        const link = document.createElement("a");
        link.href = "#";
        link.textContent = category;
        link.classList.add("tree-link");

        const subList = document.createElement("ul");

        data[category].forEach(function (item) {
            const subItem = document.createElement("li");
            subItem.textContent = item;
            subList.appendChild(subItem);
        });

        link.addEventListener("click", function (event) {
            event.preventDefault();
            subList.classList.toggle("hidden");
        });

        listItem.appendChild(link);
        listItem.appendChild(subList);

        container.appendChild(listItem);
    }
}

createTree(categories, tree);
