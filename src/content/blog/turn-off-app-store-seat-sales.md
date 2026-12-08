---
title: "Turn Off App Store Seat Sales Unless the Product Is a Group"
description: "Multiseat subscriptions default to on. Organizations can already buy seats, App Store groups come this winter, and the buyer pays for every empty seat."
publishDate: 2026-12-08
updatedDate: 2026-12-08
category: "app store"
tags:
  - "subscriptions"
  - "indie apps"
  - "App Store Connect"
  - "pricing"
primaryKeyword: "App Store multiseat subscriptions"
faq:
  - q: "What is an App Store multiseat subscription?"
    a: "It is an auto-renewable subscription bought in a quantity greater than one, using the same product ID as an individual purchase. Each unit is a seat for one person. A customer can buy up to 100 seats as a Group Purchase. An organization can buy seats, with no maximum in Apple's documentation, through Apple Business or Apple School Manager."
  - q: "Are App Store group purchases available to customers yet?"
    a: "Apple's current pages still schedule them for later. Volume purchasing for organizations and schools launched on October 22, 2026. Apple says group purchases can be configured and tested with a Sandbox Apple Account starting in November 2026, and that they will be available on the App Store this winter. Those pages do not give a calendar date."
  - q: "Does the buyer pay for empty seats?"
    a: "Yes for Group Purchases. Apple says the group purchaser pays for every seat, whether or not each seat has a member, and invited members are never billed. Removing a member frees the seat and does not change the purchaser's transaction. The paid quantity drops at the next renewal only if the purchaser reduces the group size in subscription settings."
  - q: "Is there an automatic volume discount on App Store seat sales?"
    a: "No. Per-seat pricing at the subscription's own price is the default. A volume discount is optional, with up to five tiers, each cheaper per seat than the previous tier. Seats fill the most expensive tier first."
  - q: "Should a personal subscription leave multiseat purchasing on?"
    a: "Not unless each seat is a separate user the product is built to serve. Apple turns the setting on by default for many auto-renewable subscriptions. The purchase-options help page says to edit that setting if you do not want the impact on customers. Volume sales to organizations are already live."
draft: false
---

A personal subscription is not a team plan. Apple has turned multiseat purchasing on by default for many auto-renewable subscriptions. Organizations have been able to buy those seats since October 22, 2026. Ordinary App Store customers are next, on a schedule Apple still describes only as this winter. The person who buys the group pays for every seat, whether or not anyone is using it. The default price is the individual price, repeated once per seat. If the product is one person's, opt out before that launch. Apple's App Store Connect help says to edit purchase options if you do not want the customer impact.

Sources: [Apple, September 16, 2026, "Get your subscriptions ready for iOS 27"](https://developer.apple.com/news/?id=likeohx4), [Apple, October 22, 2026, "Offer your subscriptions to businesses and schools"](https://developer.apple.com/news/?id=yfo21auu), [Manage purchase options for an auto-renewable subscription](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-purchase-options-for-auto-renewable-subscriptions/), [Supporting multiseat purchases in your app](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app), [Managing the life cycle of multiseat subscriptions](https://developer.apple.com/documentation/storekit/managing-the-life-cycle-of-multiseat-subscriptions), and [MacRumors, December 1, 2026](https://www.macrumors.com/2026/12/01/ios-27-3-subscriptions-for-groups/).

## The default is already a sales channel

On September 16, 2026, Apple told developers that multiseat purchases were enabled by default in App Store Connect, that Volume Purchasing would launch on October 22, and that Group Purchases would launch this winter. The October 22 post said organizations and schools could buy subscription seats that day through Apple Business or Apple School Manager. It also said multiseat purchasing stays enabled unless the developer has already changed the setting, that this makes the subscription available through Apple Business, Apple School Manager, and the App Store, and that the availability options can be changed at any time.

Read the App Store half of that sentence with the note in the same post. Group purchases on the App Store are the winter launch. What is on sale now, in the business and school stores, is volume purchasing. Sandbox configuration for group purchases started in November 2026. Apple has not published a calendar day for the customer launch. On December 1, 2026, MacRumors reported that Apple's StoreKit documentation for the customer flow was public, and that the feature was still forthcoming with iOS 27.3. As of December 8, Apple's own pages still say "this winter" and "later this year."

The purchase-options help page is the page that says who is opted in, and it does not say one simple thing. The note at the top says multiseat purchases are turned on by default for all auto-renewable subscriptions, and that subscriptions created prior to September 14, 2026 that do not use StoreKit 2, or that have Family Sharing turned on, are opted out by default. A later line on the same page says existing subscriptions are opted out by default if the app does not use StoreKit 2 or has Family Sharing turned on. Those two sentences are not identical. The StoreKit documentation adds a third: new subscriptions allow multiseat purchases by default, and existing ones should be reviewed. The October 22 post says the default applies unless the setting was already changed.

Do not resolve that from memory. Open Purchase Options on each subscription and read the toggle. Apple's own warning is the decision rule: if you do not want multiseat purchasing, edit the purchase options "to avoid any impact to customers."

Custom apps cannot take that advice. The help page says purchase options are not available for subscriptions in custom apps. Those subscriptions are automatically available on Apple Business and Apple School Manager, and the developer may not opt out of multiseat purchases.

## The empty seat is on the bill

A multiseat subscription is not a new product. It is the same auto-renewable subscription and the same product ID, bought in a quantity greater than one. Each unit is a seat. Each seat is one person's access.

Apple documents two buyers. In Group Purchases, one customer, the group purchaser, buys the seats in the app and invites people. That customer pays for every seat, filled or empty. Invited members are never billed. Every seat renews on the same date. The purchaser always holds the first seat. A group holds up to 100 people, including the purchaser. In Volume Purchasing, an organization buys the seats in Apple Business or Apple School Manager and assigns them with a device management service. There is no maximum. The people who receive a seat do not pay.

The generous price is not the default. Per-seat pricing means every seat costs the price already set for the subscription. Volume discount pricing is optional: up to five tiers, each cheaper per seat than the one before it, and seats fill the most expensive tier first. Apple's worked example is the right way to read the word discount. With tiers of 1 to 5 seats at $9.99 and 6 to 10 seats at $7.99, eight seats cost five times $9.99 plus three times $7.99, which is $73.92. They do not cost eight times $7.99. No StoreKit API calculates that total. The app has to add the tiers and format the sum.

The transaction field named price is the average price per seat. Apple's life-cycle documentation says to find the bill by adding each tier's price times its quantity, not by multiplying that average by the seat count. Seats added in the middle of a period are a further trap. The App Store charges a prorated amount for the rest of the period, and the renewal stays on the existing date at the new size. The price tiers on the added-seat transaction keep the full per-seat prices, so those tiers do not add up to the amount charged.

Removing a person is not a refund. When an invited member leaves, or the purchaser removes them, access ends immediately and the seat can be offered to someone else. The purchaser's transaction does not change. The paid group size can be reduced only by the purchaser, only in subscription settings, and only at the next renewal. The app cannot reduce the count, and it cannot block the reduction. Adding seats can happen at any time, in the app or in settings.

A partial refund starts with the seats Apple calls the most recent, which are also the cheapest: unfilled seats first, then the members added most recently, and the purchaser's own seat last. A refund of the whole purchase covers every seat, filled or not. Customers cannot request that refund from inside the app. Apple says the refund-request APIs return an error for a group subscription.

## Family Sharing is a different product, and it sticks

If Family Sharing and multiseat purchases are both on, only the group purchaser can share access with family members. Every other seat is individual use. The help page requires a confirmation of that limit before the setting is saved, and it says that once Family Sharing is turned on, it cannot be turned off.

That is why the Family Sharing opt-out is not a footnote. Apple did not turn a family plan into a cheaper household plan. It added a seat bill, then kept family sharing attached only to the person who pays. Turning Family Sharing on to make a subscription feel shared is a one-way change, and it does not create a group price.

## A trial can multiply by the headcount

Group purchases support introductory offers in every payment mode Apple lists: free trial, pay up front, and pay as you go. The offer applies to every seat, except seats whose volume-discount price is already lower per day than the offer price. Seats added while an offer is running join that offer. Offer codes are not available for group purchases. Invited members do not accrue paid subscription time, so they are not eligible for win-back offers. Volume purchases through Apple Business or Apple School Manager do not support subscription offers of any kind.

If an individual subscription has an introductory offer and the group should not inherit it, the app has to set eligibility when the purchase starts. Leaving that unset is a decision. An offer that applies to every seat is an offer times the headcount, paid by one person when it ends, including any seat that is still empty.

## The toggle is not the storefront

Customers buy a group subscription in the app. The purchase passes the total number of seats after the purchase, not the number of seats to add. On iOS 27.3, iPadOS 27.3, and macOS 27.3 or later, that purchase fails if the subscription does not allow multiseat purchases. The options that set a seat count go back to iOS 15 and macOS 12. Seat-based pricing terms, multiseat transaction fields, and the invitation and consent sheets require 27.3. Group Purchases require Xcode 27.3 or later. Transactions that grant a seat to an invited member, or to someone an organization assigned, also arrive on tvOS, watchOS, and visionOS.

The invitation model is chosen in App Store Connect for the app, and it applies to group subscriptions bought after the change. Existing groups keep the model they were bought under, so both models can be live at once.

With Apple-hosted invitations, the system runs the invite and the purchaser manages members in subscription settings. Every invited member needs an Apple Account in the purchaser's storefront and has to accept on an Apple device. Each member who accepts gets their own transaction. Members do not see each other in those settings.

With developer-hosted invitations, members can accept on any platform and from any storefront, and they receive no App Store transaction. The developer's server is the record of who has access. App Store Connect asks for two confirmations: keep Apple's seat count current through the App Store Server API, and allow only age-appropriate customers to join. On Apple platforms, the minimum Apple names is the Declared Age Range API. If an invited member has Ask to Buy turned on and a parent or the Family Organizer chooses Don't Allow, that access has to be revoked. Storefront limits on the content, such as rights restrictions, are the developer's job to enforce before access is granted.

Access still comes from each person's own transaction, or from the developer's seat records when invitations are developer-hosted. It does not come from a list of names. The purchaser can refuse to share group membership with the developer. An app that only grants content access does not need that list. Billing trouble follows the same split. Apple contacts the group purchaser. Invited members are not told, and they cannot fix the payment. Their access follows the purchaser's subscription, including through a billing grace period.

## Leave it on only if a seat is a real person

Leave multiseat on when the product is already a group. A shared workspace, a classroom, or a small team tool can justify a seat, if each seat is a distinct person and the app can grant, revoke, and explain that access. Set the price tiers before the App Store launch. Full price times every chair is not a team plan. It is the default. Show the total, because no API will. Pick an invitation model that can actually be operated. Apple-hosted is the smaller system, and it is storefront-locked. Developer-hosted crosses regions, and it carries a server plus an age-range duty.

Turn it off when the subscription is personal. A game, a utility, a single library, a single working file. The entitlement is that one account may use the app. A seat is a second copy of that entitlement, billed to someone else, and an empty copy stays on the invoice. Volume purchasing can already sell those copies to an organization. This winter, a person will be able to buy up to 100 of them.

Disallowing multiseat on an approved subscription removes it from Apple Business and Apple School Manager. Existing groups keep renewing until the purchaser cancels. Purchasers can reduce the group and cannot add seats. Taking the subscription off Apple Business or Apple School Manager is a harder cut. Those organizational subscriptions stop renewing and are canceled at the end of the next renewal, and only the Account Holder can make that removal. The roles that can edit purchase options are Account Holder, Admin, and App Manager.

The winter launch is not a free distribution channel. It is a pricing shape. The shape Apple selected, and turned on, charges for the chair.
