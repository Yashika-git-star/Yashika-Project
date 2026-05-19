function updateCake() {

    let occasion = document.getElementById("occasion").value;
    let flavor = document.getElementById("flavor").value;
    let icing = document.getElementById("icing").value;
    let decoration = document.getElementById("decoration").value;

    let previewText = `🎂 A beautiful ${flavor} cake for ${occasion}
    with ${icing} icing and ${decoration} decorations.`;

    document.getElementById("cakePreview").innerText = previewText;

    // PRICE CALCULATION
    let price = 500;

    if (flavor === "Chocolate") price += 100;
    if (flavor === "Red Velvet") price += 150;

    if (icing === "Fondant") price += 200;
    if (icing === "Buttercream") price += 100;

    if (decoration === "Cartoon Toppers") price += 150;
    if (decoration === "Fruits") price += 120;

    document.getElementById("price").innerText = "Price: ₹" + price;
}