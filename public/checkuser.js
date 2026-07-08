async function checkuser()
{

    var res=await fetch('/user/token');
    res=await res.json();
    var html=``;
    if(res.error)
    {
        html+=`<a href="/user/dashboard">User</a>
            <ul class="sub-menu">
                <li><a href="/user/login">Login</a></li>
                <li><a href="/user/signup">Signup</a></li>
            </ul>
        `;
    }
    else
    {
        html+=`<a href="/user/dashboard">My Account</a>`;
    }
    document.getElementById('checkLogin').innerHTML=html;
}