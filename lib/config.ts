const getNumberEnv = (key: string, fallback: number) => {
    const value = process.env[key];
    if (!value) {
        return fallback;
    }

    const cleaned = value.replace(/[^\d.-]/g, '');
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : fallback;
};

const getBooleanEnv = (key: string, fallback: boolean) => {
    const value = process.env[key];
    if (!value) {
        return fallback;
    }

    const normalized = value.trim().toLowerCase();
    if (["true", "1", "yes", "on"].includes(normalized)) {
        return true;
    }
    if (["false", "0", "no", "off"].includes(normalized)) {
        return false;
    }

    return fallback;
};

const getCssSizeEnv = (key: string, fallback: string) => {
    const value = process.env[key];
    if (!value) {
        return fallback;
    }

    const trimmed = value.trim();
    return /^\d+(\.\d+)?$/.test(trimmed) ? `${trimmed}px` : trimmed;
};

const getEnvString = (key: string, fallback: string) => {
    const value = process.env[key];
    if (!value) {
        return fallback;
    }
    const trimmed = value.trim();
    if (!trimmed || /^\?+$/.test(trimmed) || (trimmed.length > 2 && (trimmed.match(/\?/g) || []).length / trimmed.length > 0.4)) {
        return fallback;
    }
    return value;
};

const timelineIconColor = process.env.NEXT_PUBLIC_TL_ICON_COLOR || "#ffffff";
const timelineIconGap = getNumberEnv("NEXT_PUBLIC_TL_ICON_GAP", 4);
const timelineIconSize = getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE", 80);
const timelineIconSizeMobile = getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_MOBILE", Math.round(timelineIconSize * 0.55));

export const config = {
    coupleNames: getEnvString("NEXT_PUBLIC_COUPLE_NAMES", "Karo & Tereza"),
    eventDate: process.env.NEXT_PUBLIC_EVENT_DATE || "2026-08-27T12:00:00",
    calendarDate: process.env.NEXT_PUBLIC_CALENDAR_DATE || "2026-08-27",
    groom: getEnvString("NEXT_PUBLIC_GROOM_NAME", "Karo"),
    groomNickName: getEnvString("NEXT_PUBLIC_GROOM_NICKNAME", "Instagram"),
    groomInstagram: getEnvString("NEXT_PUBLIC_GROOM_INSTAGRAM", "zaqaryan__47"),
    groomBio: getEnvString("NEXT_PUBLIC_GROOM_BIO", ""),
    bride: getEnvString("NEXT_PUBLIC_BRIDE_NAME", "Tereza"),
    brideNickName: getEnvString("NEXT_PUBLIC_BRIDE_NICKNAME", "Instagram"),
    brideInstagram: getEnvString("NEXT_PUBLIC_BRIDE_INSTAGRAM", "davtyan.____47"),
    brideBio: getEnvString("NEXT_PUBLIC_BRIDE_BIO", ""),
    bibleVerse: getEnvString("NEXT_PUBLIC_BIBLE_VERSE", "Կյանքի ամենաթանկ հիշողությունները ստեղծվում են սիրելի մարդկանց ներկայությամբ։"),
    bibleVerseContent: getEnvString("NEXT_PUBLIC_BIBLE_VERSE_CONTENT", "Մեզ համար մեծ երջանկություն կլինի, եթե մեր կյանքի այս կարևոր օրը կիսեք մեզ հետ և դառնաք մեր ամենագեղեցիկ հիշողությունների մի մասը։"),
    timeline_1: getEnvString("NEXT_PUBLIC_YEAR_1", ""),
    timeline_1_content: getEnvString("NEXT_PUBLIC_YEAR_1_CONTENT", ""),
    timeline_2: getEnvString("NEXT_PUBLIC_YEAR_2", "Հարգելի հյուրեր, մեր հարսանեկան արարողության համար մենք չենք սահմանել հագուստի հատուկ կանոններ (Dress Code)։ Կրեք այն հագուստը, որի մեջ Ձեզ առավել հարմարավետ, ինքնավստահ և գեղեցիկ կզգաք։"),
    timeline_2_content: getEnvString("NEXT_PUBLIC_YEAR_2_CONTENT", "Մենք մեծ ուրախությամբ կդիմավորենք նաև մեր ամենափոքրիկ հյուրերին և ուրախ կլինենք, որ նրանք կդառնան մեր տոնի մի մասը։"),
    timeline_3: getEnvString("NEXT_PUBLIC_YEAR_3", "Միայն սիրով խնդրում ենք ծնողներին ուշադրություն դարձնել, որպեսզի զուգապարի, հարսնապարի , տորթի կտրման և այլ արարողությունների ժամանակ երեխաները չլինեն սրահի կենտրոնում՝ ապահովելով արարողությունների անխափան ընթացքը։"),
    timeline_3_content: getEnvString("NEXT_PUBLIC_YEAR_3_CONTENT", "Շնորհակալ ենք Ձեր ըմբռնման համար։"),
    holyMatrimony: {
        enabled: process.env.NEXT_PUBLIC_HOLY_MATRIMONY === 'true',
        time: getEnvString("NEXT_PUBLIC_HOLY_MATRIMONY_TIME", "00:00"),
        place: getEnvString("NEXT_PUBLIC_HOLY_MATRIMONY_PLACE", "Default Church"),
        place_details: getEnvString("NEXT_PUBLIC_HOLY_MATRIMONY_PLACE_DETAILS", "Default Street"),
        googleMapsLink: getEnvString("NEXT_PUBLIC_HOLY_MATRIMONY_GOOGLE_MAPS", "https://maps.app.goo.gl/vPmfWux29qYYfkJTA"),
    },
    weddingReception: {
        enabled: process.env.NEXT_PUBLIC_WEDDING_RECEPTION === 'true',
        time: getEnvString("NEXT_PUBLIC_WEDDING_RECEPTION_TIME", "00:00"),
        place: getEnvString("NEXT_PUBLIC_WEDDING_RECEPTION_PLACE", "Default Venue"),
        place_details: getEnvString("NEXT_PUBLIC_WEDDING_RECEPTION_PLACE_DETAILS", "Default Street"),
        googleMapsLink: getEnvString("NEXT_PUBLIC_WEDDING_RECEPTION_GOOGLE_MAPS", "https://maps.app.goo.gl/fQGiC37iEx6fcuNq8"),
    },
    livestreaming: {
        enabled: process.env.NEXT_PUBLIC_LIVE_STREAMING !== 'false',
        time: getEnvString("NEXT_PUBLIC_LIVE_STREAMING_TIME", "Ավելի հարմարավետ լինելու համար մենք պատրաստել ենք Telegram-յան էջ, որտեղ կարող եք ներբեռնել օրվա գեղեցիկ կադրերը"),
        link: getEnvString("NEXT_PUBLIC_LIVE_STREAMING_LINK", "https://t.me/+KPZqNol7EAA2MzAy"),
        detail: getEnvString("NEXT_PUBLIC_LIVE_STREAMING_DETAIL", ""),
    },
    prewedding: {
        enabled: process.env.NEXT_PUBLIC_PREWEDDING === 'true',
        link: getEnvString("NEXT_PUBLIC_PREWEDDING_CODE_LINK_EMBED", "/assets/lovestory.mp4"),
        detail: getEnvString("NEXT_PUBLIC_PREWEDDING_DETAIL", "Every love story is beautiful, but ours is my favorite."),
    },
    rsvp: {
        enabled: process.env.NEXT_PUBLIC_RSVP === 'true',
        detail: getEnvString("NEXT_PUBLIC_RSVP_DETAIL", "Kindly express your best wishes and kindly confirm your attendance by using the form provided below. Thank you."),
    },
    thankyou: getEnvString("NEXT_PUBLIC_THANKYOU", "ՇՆՈՐՀԱԿԱԼՈՒԹՅՈՒՆ"),
    thankyouDetail: getEnvString("NEXT_PUBLIC_THANKYOU_DETAIL", "Մեզ համար մեծ պատիվ կլինի Ձեր ներկայությունը մեր տոնին։"),
    dayTimeline: [
        {
            time: getEnvString("NEXT_PUBLIC_TL_TIME_1", "11:00"),
            title: getEnvString("NEXT_PUBLIC_TL_TITLE_1", "Փեսայի տուն"),
            place: getEnvString("NEXT_PUBLIC_TL_PLACE_1", "ք․Արմավիր"),
            address: getEnvString("NEXT_PUBLIC_TL_ADDRESS_1", "Լերմոնտով 5,11"),
            mapLink: getEnvString("NEXT_PUBLIC_TL_MAP_1", "https://maps.app.goo.gl/kQMLhituD7Pic3a1A"),
            icon: process.env.NEXT_PUBLIC_TL_ICON_1 || "/assets/grom1.png",
            iconSize: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_1", getNumberEnv("NEXT_PUBLIC_TL_SIZE_1", timelineIconSize)),
            iconSizeMobile: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_MOBILE_1", getNumberEnv("NEXT_PUBLIC_TL_SIZE_MOBILE_1", process.env.NEXT_PUBLIC_TL_ICON_SIZE_MOBILE ? timelineIconSizeMobile : Math.round(getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_1", getNumberEnv("NEXT_PUBLIC_TL_SIZE_1", timelineIconSize)) * 0.55))),
            iconColor: process.env.NEXT_PUBLIC_TL_ICON_COLOR_1 || timelineIconColor,
            iconGap: getNumberEnv("NEXT_PUBLIC_TL_ICON_GAP_1", timelineIconGap),
        },
        {
            time: getEnvString("NEXT_PUBLIC_TL_TIME_2", "12:00"),
            title: getEnvString("NEXT_PUBLIC_TL_TITLE_2", "Հարսի տուն"),
            place: getEnvString("NEXT_PUBLIC_TL_PLACE_2", "ք․Արմավիր"),
            address: getEnvString("NEXT_PUBLIC_TL_ADDRESS_2", "Խաչատուր աբովյան 174"),
            mapLink: getEnvString("NEXT_PUBLIC_TL_MAP_2", "https://maps.app.goo.gl/48KqKhimSLov2o277"),
            icon: process.env.NEXT_PUBLIC_TL_ICON_2 || "/assets/bride.png",
            iconSize: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_2", getNumberEnv("NEXT_PUBLIC_TL_SIZE_2", timelineIconSize)),
            iconSizeMobile: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_MOBILE_2", getNumberEnv("NEXT_PUBLIC_TL_SIZE_MOBILE_2", process.env.NEXT_PUBLIC_TL_ICON_SIZE_MOBILE ? timelineIconSizeMobile : Math.round(getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_2", getNumberEnv("NEXT_PUBLIC_TL_SIZE_2", timelineIconSize)) * 0.55))),
            iconColor: process.env.NEXT_PUBLIC_TL_ICON_COLOR_2 || timelineIconColor,
            iconGap: getNumberEnv("NEXT_PUBLIC_TL_ICON_GAP_2", timelineIconGap),
        },
        {
            time: getEnvString("NEXT_PUBLIC_TL_TIME_3", "13:30"),
            title: getEnvString("NEXT_PUBLIC_TL_TITLE_3", "Մեղր Լավաշ"),
            place: getEnvString("NEXT_PUBLIC_TL_PLACE_3", "ք․Արմավիր"),
            address: getEnvString("NEXT_PUBLIC_TL_ADDRESS_3", "Լերմոնտով 5,11"),
            mapLink: getEnvString("NEXT_PUBLIC_TL_MAP_3", "https://maps.app.goo.gl/kQMLhituD7Pic3a1A"),
            icon: process.env.NEXT_PUBLIC_TL_ICON_3 || "/assets/honey.png",
            iconSize: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_3", getNumberEnv("NEXT_PUBLIC_TL_SIZE_3", timelineIconSize)),
            iconSizeMobile: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_MOBILE_3", getNumberEnv("NEXT_PUBLIC_TL_SIZE_MOBILE_3", process.env.NEXT_PUBLIC_TL_ICON_SIZE_MOBILE ? timelineIconSizeMobile : Math.round(getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_3", getNumberEnv("NEXT_PUBLIC_TL_SIZE_3", timelineIconSize)) * 0.55))),
            iconColor: process.env.NEXT_PUBLIC_TL_ICON_COLOR_3 || timelineIconColor,
            iconGap: getNumberEnv("NEXT_PUBLIC_TL_ICON_GAP_3", timelineIconGap),
        },
        {
            time: getEnvString("NEXT_PUBLIC_TL_TIME_4", "15:00"),
            title: getEnvString("NEXT_PUBLIC_TL_TITLE_4", "Պսակադրություն"),
            place: getEnvString("NEXT_PUBLIC_TL_PLACE_4", "Սուրբ Գայանե Եկեղեցի"),
            address: getEnvString("NEXT_PUBLIC_TL_ADDRESS_4", "Վաղարշապատ"),
            mapLink: getEnvString("NEXT_PUBLIC_TL_MAP_4", "https://maps.app.goo.gl/BHcu7qtmUQfhe38v7"),
            icon: process.env.NEXT_PUBLIC_TL_ICON_4 || "/assets/church.svg",
            iconSize: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_4", getNumberEnv("NEXT_PUBLIC_TL_SIZE_4", timelineIconSize)),
            iconSizeMobile: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_MOBILE_4", getNumberEnv("NEXT_PUBLIC_TL_SIZE_MOBILE_4", process.env.NEXT_PUBLIC_TL_ICON_SIZE_MOBILE ? timelineIconSizeMobile : Math.round(getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_4", getNumberEnv("NEXT_PUBLIC_TL_SIZE_4", timelineIconSize)) * 0.55))),
            iconColor: process.env.NEXT_PUBLIC_TL_ICON_COLOR_4 || timelineIconColor,
            iconGap: getNumberEnv("NEXT_PUBLIC_TL_ICON_GAP_4", timelineIconGap),
        },
        {
            time: getEnvString("NEXT_PUBLIC_TL_TIME_5", "17:30"),
            title: getEnvString("NEXT_PUBLIC_TL_TITLE_5", "Խնջույք"),
            place: getEnvString("NEXT_PUBLIC_TL_PLACE_5", "Արև ռեստորանային համալիր"),
            address: getEnvString("NEXT_PUBLIC_TL_ADDRESS_5", "ք․ Մեծամոր"),
            mapLink: getEnvString("NEXT_PUBLIC_TL_MAP_5", "https://maps.app.goo.gl/1ETjRhTD5vsWQk8i6"),
            icon: process.env.NEXT_PUBLIC_TL_ICON_5 || "/assets/restauraant.webp",
            iconSize: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_5", getNumberEnv("NEXT_PUBLIC_TL_SIZE_5", timelineIconSize)),
            iconSizeMobile: getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_MOBILE_5", getNumberEnv("NEXT_PUBLIC_TL_SIZE_MOBILE_5", process.env.NEXT_PUBLIC_TL_ICON_SIZE_MOBILE ? timelineIconSizeMobile : Math.round(getNumberEnv("NEXT_PUBLIC_TL_ICON_SIZE_5", getNumberEnv("NEXT_PUBLIC_TL_SIZE_5", timelineIconSize)) * 0.55))),
            iconColor: process.env.NEXT_PUBLIC_TL_ICON_COLOR_5 || timelineIconColor,
            iconGap: getNumberEnv("NEXT_PUBLIC_TL_ICON_GAP_5", timelineIconGap),
        }
    ],
    dayTimelineStyle: {
        desktopItemGap: getNumberEnv("NEXT_PUBLIC_TL_ITEMS_GAP_DESKTOP", 8),
        mobileItemGap: getNumberEnv("NEXT_PUBLIC_TL_ITEMS_GAP_MOBILE", 16),
    },
    dayTimelineConfig: {
        showTime: getBooleanEnv("NEXT_PUBLIC_TL_SHOW_TIME", true),
        showTitle: getBooleanEnv("NEXT_PUBLIC_TL_SHOW_TITLE", true),
        showPlace: getBooleanEnv("NEXT_PUBLIC_TL_SHOW_PLACE", true),
        showAddress: getBooleanEnv("NEXT_PUBLIC_TL_SHOW_ADDRESS", true),
        textColor: process.env.NEXT_PUBLIC_TL_TEXT_COLOR || "#ffffff",
        timeColor: process.env.NEXT_PUBLIC_TL_TIME_COLOR || "#ffffff",
        timeSize: getCssSizeEnv("NEXT_PUBLIC_TL_TIME_SIZE", "18px"),
        titleSize: getCssSizeEnv("NEXT_PUBLIC_TL_TITLE_SIZE", "14px"),
        placeSize: getCssSizeEnv("NEXT_PUBLIC_TL_PLACE_SIZE", "12px"),
        addressSize: getCssSizeEnv("NEXT_PUBLIC_TL_ADDRESS_SIZE", "10px"),
        iconBgColor: process.env.NEXT_PUBLIC_TL_ICON_BG_COLOR || "rgba(10, 10, 10, 0.9)",
        iconBorderColor: process.env.NEXT_PUBLIC_TL_ICON_BORDER_COLOR || "rgba(255, 255, 255, 0.2)",
        bgImage: process.env.NEXT_PUBLIC_TL_BG_IMAGE || "/slide_5.jpg",
        bgSize: process.env.NEXT_PUBLIC_TL_BG_SIZE || "cover",
    },
    journeyTimelineConfig: {
        showTitle: getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_TITLE", true),
        showContent: getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_CONTENT", true),
        textColor: process.env.NEXT_PUBLIC_YEAR_TEXT_COLOR || "#ffffff",
        titleColor: process.env.NEXT_PUBLIC_YEAR_TITLE_COLOR || "#ffffff",
        titleSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_TITLE_SIZE", "20px"),
        contentSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_CONTENT_SIZE", "20px"),
        itemsGap: getCssSizeEnv("NEXT_PUBLIC_YEAR_ITEMS_GAP", "20px"),
    },
    journeyTimeline: [
        {
            enabled: getBooleanEnv("NEXT_PUBLIC_YEAR_1_ENABLED", true),
            showTitle: getBooleanEnv("NEXT_PUBLIC_YEAR_1_SHOW_TITLE", getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_TITLE", true)),
            showContent: getBooleanEnv("NEXT_PUBLIC_YEAR_1_SHOW_CONTENT", getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_CONTENT", true)),
            title: process.env.NEXT_PUBLIC_YEAR_1 || "",
            content: process.env.NEXT_PUBLIC_YEAR_1_CONTENT || "",
            titleSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_1_TITLE_SIZE", getCssSizeEnv("NEXT_PUBLIC_YEAR_TITLE_SIZE", "20px")),
            contentSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_1_CONTENT_SIZE", getCssSizeEnv("NEXT_PUBLIC_YEAR_CONTENT_SIZE", "20px")),
        },
        {
            enabled: getBooleanEnv("NEXT_PUBLIC_YEAR_2_ENABLED", true),
            showTitle: getBooleanEnv("NEXT_PUBLIC_YEAR_2_SHOW_TITLE", getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_TITLE", true)),
            showContent: getBooleanEnv("NEXT_PUBLIC_YEAR_2_SHOW_CONTENT", getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_CONTENT", true)),
            title: process.env.NEXT_PUBLIC_YEAR_2 || "",
            content: process.env.NEXT_PUBLIC_YEAR_2_CONTENT || "",
            titleSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_2_TITLE_SIZE", getCssSizeEnv("NEXT_PUBLIC_YEAR_TITLE_SIZE", "20px")),
            contentSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_2_CONTENT_SIZE", getCssSizeEnv("NEXT_PUBLIC_YEAR_CONTENT_SIZE", "20px")),
        },
        {
            enabled: getBooleanEnv("NEXT_PUBLIC_YEAR_3_ENABLED", true),
            showTitle: getBooleanEnv("NEXT_PUBLIC_YEAR_3_SHOW_TITLE", getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_TITLE", true)),
            showContent: getBooleanEnv("NEXT_PUBLIC_YEAR_3_SHOW_CONTENT", getBooleanEnv("NEXT_PUBLIC_YEAR_SHOW_CONTENT", true)),
            title: process.env.NEXT_PUBLIC_YEAR_3 || "",
            content: process.env.NEXT_PUBLIC_YEAR_3_CONTENT || "",
            titleSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_3_TITLE_SIZE", getCssSizeEnv("NEXT_PUBLIC_YEAR_TITLE_SIZE", "20px")),
            contentSize: getCssSizeEnv("NEXT_PUBLIC_YEAR_3_CONTENT_SIZE", getCssSizeEnv("NEXT_PUBLIC_YEAR_CONTENT_SIZE", "20px")),
        }
    ]
};
