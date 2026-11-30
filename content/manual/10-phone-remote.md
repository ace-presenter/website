# Phone remote

<a id="help-remote-pair"></a>

## Connect the phone remote

*Run the service from your phone with the ACE Presenter Remote app for iPhone and Android.*

The ACE Presenter Remote app lets you move through the service, blank the screens and pick songs from a phone or tablet. It works with both the Mac and the Windows app. The phone remote needs Pro or Venue.

### Before you start

- Install **ACE Presenter Remote** on the phone from the App Store or Google Play.
- Put the phone and the computer on the **same network**, the same Wi-Fi or office network.
- Open ACE Presenter on the computer.

### Connect

1. Open ACE Presenter Remote on the phone.
2. Under **On your network**, tap your presenter. If it still says **No presenters found yet.** after a few seconds, type the computer's address (for example `192.168.1.20`) into **Presenter IP** and tap **Connect**.
3. On the computer, a **PHONE REMOTE** card asks whether to allow the phone, by its name, to control ACE. Click **Allow**.

Until you answer, the phone can only look. A phone you've allowed connects straight away next time.

### Find the computer's address

> **On a Mac**
>
> 1. Open **Settings** (`⌘,`).

> **On Windows**
>
> 1. Open **File › Preferences…** (`Ctrl+,`).

2. Turn on **Show advanced** at the bottom of the sidebar, and choose **Network**.
3. The address is listed under **Local interfaces (for remote operator tablets)**. Click the copy button beside it to copy it.

> **On a Mac**
>
> The first time, your Mac may ask whether ACE Presenter can find devices on your local network. Choose **Allow**.

> **On Windows**
>
> When the remote starts, the status bar at the bottom of the window also briefly shows **Remote:** followed by the address.


### Manage phones

> **On a Mac**
>
> In **Settings › Network**, under **Phone remote**:

> **On Windows**
>
> In **Preferences › Network** (turn on **Show advanced**), under **Phone remote**:


- **Let phones connect (ACE Presenter Remote)** turns the remote on or off. Off closes every phone's connection.
- **Approve new phones automatically** skips the question. Only use it on a network you trust: any phone on it could then control ACE.
- **Approved phones** lists phones you've allowed. Click **Remove** to take one off.

> **On Windows**
>
> **Workspace › Start / Stop Remote Server** (`Ctrl+R`) also turns the remote on or off.


> **Tip:** No presenter to practise on? Tap **Try the demo** in the app to explore it with sample data.

### On the Free plan

A phone that tries to connect is turned away, and ACE tells you the phone remote is part of ACE Pro. If this computer had ACE before 3.0, you keep the phone remote for six months after 3.0 came out. See [plans](#help-plans).

---

<a id="help-remote-troubleshoot"></a>

## Fix phone remote problems

*Quick fixes when the phone can't find ACE, won't connect, or can look but not control.*

Most phone remote problems come down to the network. Try these in order.

### "No presenters found yet."

- Check the phone and the computer are on the **same** network. A phone on mobile data, or on a guest Wi-Fi, can't see the computer.
- Check ACE Presenter is open on the computer, and that **Let phones connect (ACE Presenter Remote)** is on. See [Connect the phone remote](#help-remote-pair).
- Some church and office networks hide devices from each other. Type the computer's address into **Presenter IP** and tap **Connect** instead.

> **On a Mac**
>
> Check that ACE Presenter may use the local network: **System Settings › Privacy & Security › Local Network**.

> **On Windows**
>
> If the remote was turned off, **Workspace › Start / Stop Remote Server** (`Ctrl+R`) turns it back on, and the status bar shows **Remote:** and the address. Pressed while it's running, the same command shows **Remote stopped**. If Windows asked whether to let ACE Presenter use the network and it was blocked, allow it for private networks in Windows Security's firewall settings.


### "Couldn't reach the presenter."

The address is wrong, or the two devices aren't on the same network. Check the address again. The computer's address can change after a restart or a new Wi-Fi connection.

### The phone connects but can't change anything

It's waiting for you. Click **Allow** on the **PHONE REMOTE** card on the computer. Until then, the phone can only look.

If you clicked **Deny** by mistake, find the phone under **Turned away this session** in the **Phone remote** settings and click **Allow**.

### It worked last week and now asks again

ACE recognises a phone by its network address. If the phone gets a new address, it asks again. Click **Allow**.

### The phone is turned away straight away

The phone remote needs Pro or Venue. On ACE Free, the computer shows that the phone remote is part of ACE Pro. See [plans](#help-plans).

### The connection keeps dropping

- Keep the phone's screen on during the service, and the phone close to the Wi-Fi.
- Keep the computer plugged in with the lid open, so it doesn't sleep.
