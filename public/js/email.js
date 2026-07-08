async function sendMail(email,status,orderId,name)
{
    var res = await fetch('/admin/send-email', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            email: email,
            status:status,
            orderId:orderId,
            name:name
        })
    });
    res = await res.json();
    console.log(res.message);
    if (res.error)
    {
        Qual.errordb("Error", res.message);

    } else
    {
        Qual.successdb("Success", res.message);
    }
}