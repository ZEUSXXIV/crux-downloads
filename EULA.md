# Crux End-User Licence Agreement

Version 1.0, 28 November 2026
Copyright © 2026 ZEUSXXIV. All rights reserved.

This agreement is between you and ZEUSXXIV, the author of Crux. It covers Crux in every form it is distributed: the
desktop app and its installer, the command line (including the Linux build that the Crux GitHub Action downloads), the
SSMS extension and the MCP server, together with their updates and documentation ("Crux").

By installing, running or otherwise using Crux, you accept this agreement. If you use Crux for an organisation, you
accept it for that organisation too, and confirm that you may. If you do not accept it, do not install or use Crux.

## 1. Licence

Crux is licensed, not sold. ZEUSXXIV grants you a personal, non-exclusive, non-transferable, revocable licence to
install and use Crux, free of charge while it is offered as a preview, for your own work and your organisation's
internal work. This includes running it in your organisation's continuous integration on its own repositories.

## 2. What you may not do

Except where this agreement or the law expressly allows it, you may not:

- copy Crux, other than as needed to install and use it, and for backups;
- distribute, publish, sell, rent, lend, lease or sublicense Crux, or offer it to others as a hosted service;
- decompile, disassemble or reverse-engineer Crux, or try to obtain its source code;
- modify Crux, or make works based on it;
- use Crux, its output or any knowledge of how it works to build a product that competes with it;
- remove or change any copyright, licence or ownership notice in Crux.

Where the law where you live gives you a right that this section restricts (for example, to reverse-engineer for
interoperability), you keep that right, only to the extent the law requires.

## 3. Your data

Crux runs on your computer. Your repositories, databases, chats, connection strings and keys stay on it, except what
you choose to send to services you configure: the model provider you pick (such as Anthropic, NVIDIA or a local
Ollama), GitHub, and the databases you connect. ZEUSXXIV does not receive your code, data or keys. You are responsible
for following those services' terms and your organisation's policies when you use them through Crux.

## 4. Databases and scripts

Crux reads the running databases you connect, using only metadata, statistics and migration history. Its sandbox
writes only to a database it creates and marks as its own, on a server you choose. You are responsible for the servers
and databases you point Crux at: use a development or throwaway server for the sandbox, never a production one.

Answers, scripts, plans and checks from Crux, including text written by a language model, can be wrong or incomplete.
Review them, and test any script yourself, before you rely on them or run them against a database that matters.

## 5. Previews and updates

Crux is a preview. Its features may change, and it may be withdrawn. Crux may check for updates and install them when
you ask it to; you can turn automatic checks off in Settings. Updates are covered by this agreement. If an update comes
with a later version of this agreement, that version applies from when you install the update.

## 6. Other software

Crux includes open-source components, each under its own licence. Those licences apply to those components, and
nothing in this agreement limits your rights under them. They are listed, with their licences, in
THIRD-PARTY-NOTICES.txt, which comes with Crux and is shown in Settings, About.

Crux also includes components that Microsoft licenses for distribution inside applications, such as the SQL Server
network library (Microsoft.Data.SqlClient.SNI). Section 2 applies to them as it does to the rest of Crux: you may not
redistribute them on their own, or decompile or reverse-engineer them. Microsoft and its suppliers are not liable to
you for them, and section 8 applies to them as well.

## 7. Ownership

ZEUSXXIV keeps all rights, title and interest in Crux, including the name "Crux", its logo and its design, except for
the open-source components in section 6. No rights are granted other than those set out in this agreement.

## 8. No warranty

CRUX IS PROVIDED "AS IS" AND "AS AVAILABLE", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY AND NON-INFRINGEMENT. ZEUSXXIV DOES NOT WARRANT THAT CRUX
WILL BE ERROR-FREE, UNINTERRUPTED OR SECURE, OR THAT ITS ANSWERS OR CHECKS ARE CORRECT OR COMPLETE.

## 9. Limitation of liability

TO THE FULLEST EXTENT THE LAW ALLOWS, ZEUSXXIV IS NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR
PUNITIVE DAMAGES, OR FOR ANY LOSS OF DATA, PROFITS, REVENUE OR BUSINESS, ARISING FROM OR RELATED TO CRUX OR THIS
AGREEMENT, HOWEVER CAUSED, EVEN IF ADVISED OF THEIR POSSIBILITY. ZEUSXXIV'S TOTAL LIABILITY FOR ANY CLAIM IS LIMITED TO
THE AMOUNT YOU PAID FOR CRUX IN THE TWELVE MONTHS BEFORE THE CLAIM, WHICH DURING THE FREE PREVIEW IS ZERO. Some places do
not allow some of these limits; there, they apply as far as the law allows.

## 10. Ending the agreement

You may end this agreement at any time by uninstalling Crux. It ends automatically if you break it. When it ends, you
must stop using Crux and delete every copy you have. Sections 2, 3, 4 and 7 to 10 continue after it ends.

## 11. Contact

Questions about this agreement: open an issue at https://github.com/ZEUSXXIV/crux-downloads/issues.
