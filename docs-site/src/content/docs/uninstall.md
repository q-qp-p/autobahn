---
title: Uninstall
description: Remove Autobahn from Windows, macOS or Linux and choose whether to keep or delete your data.
---

You can uninstall Autobahn at any time. Your chats, settings and models stay on your computer unless you choose to delete them.

## Windows

1. Open the Windows **Settings** and go to **Apps** > **Installed apps**.
2. Find **Autobahn** and select **Uninstall**.
3. To delete your data too, select **Delete the application data**. Deleted data can't be restored.

Windows asks for administrator rights along the way.

## macOS

Run this command in Terminal, and then move Autobahn from the **Applications** folder to the Trash:

```sh
"$HOME/Library/Application Support/Autobahn/bin/autobahn" uninstall
```

To delete your data too, add `--purge` to the command. Deleted data can't be restored.

## Linux

To delete your data too, run this command before you remove the app. Deleted data can't be restored.

```sh
~/.local/lib/autobahn/autobahn uninstall --purge
```

Then remove the app:

- **Package:** remove `autobahn` with your package manager.
- **AppImage:** if you keep your data, run the command above without `--purge`. Then delete the AppImage file.

## Remaining data

Models in a folder that you chose yourself can remain, and so can log files on Linux. Uninstalling also doesn't delete anything you sent to others, such as emails and Support messages.
