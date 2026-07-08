async function addtoCart(packageId) {
    var res = await fetch("/user/addtocart",
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify
            ({
                packageId: packageId
            })
        });
    res = await res.json();
    //console.log(res);
    if (res.error) {
        Qual.errordb("Error", res.message);

    } else {

        Qual.successdb("Success", res.message);
    }
}