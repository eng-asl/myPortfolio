# Authentication and Windows Permissions

> Follow Mohamed’s sign-in with NTLM and Kerberos, then see how Windows uses account identifiers and group membership to check access.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/active-directory/authentication/
- **Markdown URL:** https://eng-asl.com/notes/security/active-directory/authentication.md
- **Category:** Security / Active Directory
- **Published:** 2026-12-17
- **Updated:** 2026-12-17
- **Ports:** Multiple
- **Daemon:** KDC
- **Tags:** Security, Active Directory, Windows, NTLM, Kerberos, SID

## 01. Authentication and Authorization

Imagine that Mohamed signs in successfully but gets “Access denied” when he tries to open a file in Finance. If Windows knows who he is, why can’t he open the file?

| Question | What Windows checks |
| --- | --- |
| Who are you? | Authentication verifies Mohamed’s identity. |
| What can you access? | Authorization checks whether Mohamed has permission to read the file. |

Let’s look at two ways to answer the first question. NTLM uses a challenge and a response. Kerberos uses tickets.

## 02. NTLM Authentication

NTLM (NT LAN Manager) allows a client to prove its identity without sending the user’s password directly.

### How does it work?

Imagine that Mohamed wants to access a file server using his domain account.

#### Diagram: NTLM · A domain account on a file server

The client and file server exchange a request, a challenge and a response. The domain controller validates the response for the file server.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-ntlm.svg

| Message | What happens |
| --- | --- |
| 1 · Request | The client requests authentication from the file server. |
| 2 · Challenge | The file server sends the client a random value. |
| 3 · Response | The client calculates a response using the challenge and a password-derived secret. |
| 4 · Validation | The file server asks a domain controller to validate the response. |
| 5 · Result | The domain controller returns the authentication result to the file server. |

If authentication is successful, the file server checks Mohamed's permissions to determine whether he can access the requested resource.

### What is the challenge?

The server generates a random value to tie the response to this authentication attempt. A password salt serves a different purpose. It is used when deriving a value from a password for storage.

### Is the password transmitted?

No. During normal NTLM authentication, the client sends the calculated response. It keeps both the plaintext password and the raw password hash out of the exchange.

## 03. Kerberos Authentication

Kerberos is a ticket-based authentication protocol that allows users to authenticate and access network services using tickets instead of repeatedly providing their passwords. It is the preferred authentication protocol in Active Directory environments.

### The main idea

Imagine that Mohamed wants to access a file server. Instead of authenticating directly with the file server using his password, Mohamed requests a ticket from a central authority.

Once Mohamed obtains the appropriate ticket, he presents it to the file server to authenticate and access the requested resource, provided he has the required permissions.

### What is the Key Distribution Center?

In Active Directory, the Key Distribution Center (KDC) runs on the domain controller. It has two main services.

| Service | Responsibility |
| --- | --- |
| AS | The Authentication Service handles initial authentication and issues a ticket-granting ticket (TGT). |
| TGS | The Ticket-Granting Service validates the TGT and issues a service ticket (ST) for the requested service. |

#### Diagram: Kerberos · Two tickets with different jobs

The client obtains a TGT from the authentication service, uses it to request a service ticket from the ticket-granting service and presents the service ticket to the file server.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-kerberos.svg

### Which ticket goes where?

- Mohamed’s client uses the TGT to request service tickets from the KDC.
- It presents the service ticket to the file server. A service principal name (SPN) identifies the service instance.

If Mohamed needs another service, his client can use its valid TGT to request a ticket for that service. Each service still checks his permissions.

## 04. Windows Accounts and Security Contexts

### Local user or domain user?

Imagine that Mohamed has a personal computer that is not connected to an Active Directory domain. When Mohamed creates a Windows account, this account is created and managed locally on his computer.

However, when Mohamed joins a company that uses Active Directory, Mahmoud can create a domain account for him. Mohamed can then use this account to access authorized computers and resources within the domain.

#### Diagram: The same username in two places

DESKTOP01 manages one account named Mohamed. The COMPANY domain manages a different account with the same name.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-identities.svg

| Account | Username format | Example |
| --- | --- | --- |
| Local | `COMPUTER\Username` | `DESKTOP01\Mohamed` |
| Domain | `DOMAIN\Username` | `COMPANY\Mohamed` |

### Workgroup or domain?

When a Windows computer is not joined to an Active Directory domain, it can operate as part of a workgroup. Each computer manages its own local accounts and security settings. Many Windows installations use `WORKGROUP` as the default name.

A workgroup operates without Active Directory. Joining a domain allows central management of users, computers and policies. The computer can still have local accounts.

### Identity and local privileges

Being a local user or a domain user does not necessarily determine the account's privileges. Both can have administrative or standard user permissions on a computer.

| Security context | What it means on this computer |
| --- | --- |
| Standard user | Limited permissions for everyday work. |
| Administrator | A local or domain account with administrative rights on the computer. |
| SYSTEM | A highly privileged built-in identity used by Windows and certain services. |

### Administrator and SYSTEM

An administrator signs in with a user account. A Windows service may run as `NT AUTHORITY\SYSTEM`. Those are different identities even when both can perform administrative tasks.

### Understanding your own Windows identity

Windows uses an access token to describe a process’s security context. The `whoami` utility reports the current identity. Its detailed output distinguishes the account name and SID, group memberships and privileges in the current token.

## 05. Security Identifiers and Relative Identifiers

Imagine that Ahmed creates a user account for John and later decides to change John's username. How does Windows recognize that this is still the same account?

A SID is a unique identifier used by Windows to identify security principals, such as users, computers, and security groups. Renaming John’s account leaves its SID unchanged.

#### Diagram: An account SID, split at the last hyphen

The computer or domain SID is S-1-5-21-111111-222222-333333. The account RID is 1002.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-sid.svg

For a regular local or domain account, the final component is the relative identifier (RID). It identifies the account within the issuing computer or domain. You can’t read John’s permissions from that number.

### Well-known RIDs

| RID | Account or group |
| --- | --- |
| 500 | Built-in Administrator |
| 501 | Built-in Guest |
| 512 | Domain Admins |
| 513 | Domain Users |
| 515 | Domain Computers |
| 516 | Domain Controllers |
| 518 | Schema Admins |
| 519 | Enterprise Admins |

## 06. Local Groups and Domain Groups

Imagine that Ahmed wants to give John administrative permissions on a single computer without granting him administrative access to the entire domain.

| Feature | Local groups | Domain groups |
| --- | --- | --- |
| Location | Local computer | Active Directory |
| Management | On the computer | Centrally in the directory |
| Purpose | Access on this computer | Access to local and network resources |
| Members | Eligible local or domain identities | Eligible identities according to group scope |
| Example | Local Administrators | Domain Admins |

John can belong to the local Administrators group on one workstation while remaining a regular domain user. He does not need to belong to Domain Admins.

### What do the predefined groups do?

Active Directory provides several predefined security groups with different administrative responsibilities.

#### Diagram: Administrative groups and operator groups

Domain, Enterprise and Schema Admins have different scopes. Backup, Server, Account and Print Operators have more specific responsibilities.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-groups.svg

| Group | Main responsibility |
| --- | --- |
| Domain Users | Regular domain user membership |
| Domain Admins | Administration of one domain |
| Enterprise Admins | Forest-wide administration |
| Schema Admins | Changes to the Active Directory schema |
| Backup Operators | Backup and restoration |
| Server Operators | Certain administrative tasks on domain controllers |
| Account Operators | Management of certain accounts and groups |
| Print Operators | Printer administration on domain controllers |

### What is the Active Directory schema?

The schema defines the structure of Active Directory objects, while security groups help determine access and administrative permissions.

- Object classes define which kinds of objects can exist.
- Attributes define what information an object can contain.

| Object class | Example attributes |
| --- | --- |
| User | Username, email address, display name |
| Computer | Computer name, operating system |
| Group | Group name, members |

## 07. Windows Credential Management

### Where does Windows store credentials?

Windows uses different components to store or manage credentials depending on the account type and authentication process.

#### Diagram: Local accounts, logon sessions and domain accounts

On a workstation, SAM holds local account data and LSASS manages authentication and sessions. A domain controller stores domain data in NTDS.dit.

Illustration URL: https://eng-asl.com/media/notes/security/figures/ad-credentials.svg

| Component | Role |
| --- | --- |
| SAM | The Security Accounts Manager stores local account information and password hashes. |
| NTDS.dit | The AD DS database stores domain objects and protected credential information. |
| LSASS | The Local Security Authority Subsystem Service handles authentication and manages logon sessions. |

### Why is LSASS critical?

The Windows process `lsass.exe` helps enforce security policy. The sensitive data associated with a logon session depends on the authentication method and Windows configuration.

| Credential type | Description |
| --- | --- |
| NT hashes | Password-derived values used in NTLM authentication |
| Kerberos tickets | Ticket-granting tickets and service tickets |
| Plaintext passwords | May be present under certain legacy configurations |

### What makes credential exposure dangerous?

LSASS credential dumping refers to the theft of sensitive authentication data from the process’s memory. Exposure can lead to impersonation, unauthorized access, privilege escalation and lateral movement.

### What does replication have to do with credentials?

Remember DC01 and DC02 from the first article? They replicate changes to keep their copies of the directory in sync. DCSync refers to abuse of directory replication rights that can expose protected domain credentials.

Backup privileges and replication rights are separate. Membership in Backup Operators alone does not grant directory replication rights.

## 08. Essential Services and Protocols

Active Directory relies on several network services and protocols for authentication, directory access, resource sharing, and remote management.

| Service | Main purpose |
| --- | --- |
| DNS | Resolves names and helps clients locate domain controllers through SRV records. |
| Kerberos | Provides ticket-based authentication. |
| LDAP | Lets applications read and manage directory entries. |
| SMB | Provides access to shared files, folders and printers. |
| Global Catalog | Supports searches across domains in the forest. |
| RPC | Lets processes request operations from remote processes or computers. |
| WinRM | Supports Windows remote management, including PowerShell remoting. |

### Common service ports

| Port | Transport | Service and purpose |
| --- | --- | --- |
| 53 | TCP/UDP | DNS name resolution and service discovery |
| 88 | TCP/UDP | Kerberos authentication |
| 135 | TCP | RPC endpoint mapper |
| 139 | TCP | Legacy SMB over NetBIOS |
| 389 | TCP/UDP | LDAP queries over TCP and DC discovery via CLDAP over UDP |
| 445 | TCP | SMB resource sharing |
| 464 | TCP/UDP | Kerberos password changes |
| 636 | TCP | LDAP over TLS |
| 3268 | TCP | Global Catalog searches |
| 3269 | TCP | Global Catalog over TLS |
| 5985 | TCP | WinRM over HTTP |
| 5986 | TCP | WinRM over HTTPS |

Now imagine an internal application needs John’s work email address. How does it ask the directory for that one piece of information? That’s where LDAP comes in.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/active-directory/authentication/
- Security section index: https://eng-asl.com/notes/security/
- [Microsoft Learn · Kerberos authentication](https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview)
