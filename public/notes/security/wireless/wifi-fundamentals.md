# Introduction to Wi-Fi Penetration Testing with Wifit3

> Use a wireless lab example to read a network advertisement, interpret a client connection and write a finding you can support.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/security/wireless/wifi-fundamentals/
- **Markdown URL:** https://eng-asl.com/notes/security/wireless/wifi-fundamentals.md
- **Category:** Security / Wireless Security
- **Published:** 2026-12-05
- **Updated:** 2026-12-05
- **Ports:** Not applicable
- **Daemon:** Not applicable
- **Tags:** Wi-Fi, Wireless Security, Wifit3

## Does my phone use the security mode I configured?

Suppose your lab router advertises WPA3, but it also accepts older devices. What evidence would tell you which protection your phone actually used?

Use three records from the same test window: the router configuration, the network advertisement seen by Wifit3 and the connection details for your own phone. The first records your intention, the second shows what the router offers, and the third identifies what one client negotiated.

Wifit3 is a terminal application that observes Wi-Fi through a supported USB radio adapter. In this example it supplies the over-the-air view. The names and settings below illustrate how to interpret a result.

## Which access point did the adapter see?

An access point (AP) provides wireless access. Your phone is a station (STA). The AP periodically sends a management frame called a beacon to advertise the network and its capabilities.

| Field | Example | How to read it |
| --- | --- | --- |
| Service set identifier (SSID) | Lab-WiFi | The network name displayed to users. Multiple access points can share it. |
| Basic service set identifier (BSSID) | 02:00:00:00:00:01 | The identifier for this particular wireless service set. Match it to the router inventory. |
| Channel | 36 | The radio channel on which this advertisement was observed. |

Two radios on the same router can advertise the same SSID on different channels. An unfamiliar BSSID deserves an inventory check. A duplicate name alone is insufficient evidence of an impersonating access point, sometimes called an evil twin.

## What protection does the network offer?

Wi-Fi Protected Access (WPA) identifies a family of security protocols. Read the generation and the authentication mode together.

| Advertised mode | What it means for a personal network |
| --- | --- |
| WPA2-Personal | The access point and clients use a pre-shared key (PSK). A weak shared passphrase puts all devices using it at risk. |
| WPA3-Personal | Simultaneous Authentication of Equals (SAE) is a password-authenticated exchange designed to resist passive offline password guessing. |
| WPA2/WPA3 transition | Both modes are offered. A compatible phone can use WPA3 while another client uses WPA2. |
| Wired Equivalent Privacy (WEP) | An obsolete design with weaknesses in how encryption keys are used. A network still offering WEP needs a configuration change. |

Wi-Fi Protected Setup (WPS) is a separate enrollment feature. A router can advertise WPA2 and also offer WPS. Check the configured enrollment method: a PIN and a physical push-button window have different security properties.

## What happens when the phone joins?

On WPA2-Personal, the access point and the phone already share key material before the four-way handshake begins. The exchange confirms possession of that material and establishes keys for this connection.

- The access point and client each contribute a fresh value, called a nonce. Both sides use the shared Pairwise Master Key (PMK), the nonces and their addresses to derive a Pairwise Transient Key (PTK).
- The key exchange uses Extensible Authentication Protocol over LAN (EAPOL) frames. Integrity checks help each side validate the exchange. The wireless passphrase itself is never sent in those frames.
- A PMK identifier (PMKID) identifies master-key material. Seeing an identifier or handshake record establishes what the adapter observed. Recovering a password would require separate evidence.

Protected Management Frames (PMF) protect certain management messages, including disconnection messages after protection is established. Distinguish an AP advertising PMF capability from a client connection that actually uses it.

## What can you conclude from this example?

Suppose Wifit3 shows that Lab-WiFi advertises both WPA2 and WPA3. The router lists the same BSSID, and its client log identifies SAE for the phone at the time it joined.

Finding: the AP offered transition mode, and this phone used WPA3 for the observed connection. If your requirement is WPA3 for every device, the advertised WPA2 option is the configuration gap. The example provides no evidence that anyone forced a downgrade.

If the client log is missing and the adapter saw only a beacon, report the advertised modes and leave the phone's negotiated mode unknown. Record the BSSID, timestamp and channel so another reader can check the same observation.

## Why might a connection be missing from the view?

Monitor mode lets a compatible adapter receive nearby wireless frames without joining the network. A radio listening on one channel can miss an exchange on another. A short observation can also miss a phone that connected earlier.

Wifit3's project lists supported adapter chipsets and radio bands. Check the hardware revision as well as the product name. In a virtual machine, the guest also needs access to the physical USB adapter. An empty view alone says little about whether the router is online.

## References and Source Attribution

- Author: [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/) (https://eng-asl.com/)
- Canonical article: https://eng-asl.com/notes/security/wireless/wifi-fundamentals/
- Security section index: https://eng-asl.com/notes/security/
- [Wifit3 project documentation](https://github.com/derv82/wifit3#supported-hardware): Supported USB adapters and radio bands.
- [Apple Platform Security](https://support.apple.com/en-ie/guide/security-pdf/sec8a67fa93d/1/web/1): Wireless security modes and management frame protection.
