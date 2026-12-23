(() => {
    "use strict";
    
    const PAGE_STYLE_ID = "tdx-no-more-purple-page";
    const FEED_STYLE_ID = "tdx-no-more-purple-feed";
    const SEARCH_STYLE_ID = "tdx-dark-global-search";
    const DODGER_BLUE = "#1e90ff";
    const HEADER_GRAY = "#99a2b1";
    const LABEL_GRAY = "#8d96a8";
    const ICON_GRAY = "#889fc7";
    const TITLE_GRAY = "#a0a8b7";
    const PANEL_BG = "#282c34";
    const CONTROL_BG = "#2e333c";
    const HOME_ICON_SVG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 576 512'%3E%3Cpath fill='%23889fc7' d='M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 35.5-28.8 64.2-64.2 64.2H384c-35.3 0-64-28.7-64-64v-64c0-17.7-14.3-32-32-32s-32 14.3-32 32v64c0 35.3-28.7 64-64 64H128.1c-35.5 0-64.2-28.8-64.2-64.2l.7-160.2h-32c-18 0-32-14-32-32.1 0-9 3-17 10-24L266.4 8c6-5.3 13.7-8 21.6-8s15.6 2.7 21.6 8L565.7 231.5c7 7 10.1 15 10.1 24z'/%3E%3C/svg%3E\")";
    
    const NOTIFICATION_ICON_SVG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512'%3E%3Cpath fill='%231e90ff' d='M224 512c35.3 0 64-28.7 64-64H160c0 35.3 28.7 64 64 64zm215.4-149.7c-19.3-20.8-55.4-52.1-55.4-154.3 0-77.7-54.5-139.9-128-155.2V32c0-17.7-14.3-32-32-32s-32 14.3-32 32v20.8C118.5 68.1 64 130.3 64 208c0 102.2-36.1 133.5-55.4 154.3-6 6.5-8.6 14.2-8.6 21.7 0 16.4 12.9 32 32.1 32h383.8c19.2 0 32.1-15.6 32.1-32 0-7.5-2.6-15.2-8.6-21.7z'/%3E%3C/svg%3E\")";
    const dashboardDropdown = `.tdx-dashboard .tdx-control-bar--filter > .tdx-dropdown:is(
        [aria-label="Group By Options"], [aria-label="Filters Builder"],
        [aria-label="Report Filters"], [aria-label="Configure Grid"]
    )`;
    const ticketDetail = "form:has(#thTicket_spnTitle)";
    const resultsGrid = "table.tdclient-grid";
    const fixedHeader = `:is(form:has(${resultsGrid}), ${ticketDetail}) #divHeader`;
    const fixedToolbar = `${fixedHeader} :is(.tdx-button-bar, #divTabHeader)`;
    const pageCss = `
        :root {
            --tdx-link-color: ${DODGER_BLUE} !important;
            --bs-link-color: ${DODGER_BLUE} !important;
            --bs-link-hover-color: ${DODGER_BLUE} !important;
            --tdx-primary: ${HEADER_GRAY} !important;
            --bs-primary: ${HEADER_GRAY} !important;
            --bs-primary-rgb: 153, 162, 177 !important;
        }

        /* One Dark surface colors sampled on Work Management and its TDNext frame. */
        @media screen {
            :root {
                color-scheme: dark;
                --tdx-dark-surface: ${PANEL_BG};
                --tdx-dark-chrome: ${CONTROL_BG};
                --tdx-dark-text: #abb2bf;
                --tdx-dark-border: #545e6f;
                --bs-body-bg: var(--tdx-dark-surface) !important;
                --bs-body-color: ${HEADER_GRAY} !important;
                --bs-border-color: var(--tdx-dark-border) !important;
            }

            /* Fallback for light surfaces outside the known TDX components. */
            html body [data-tdx-tone~="surface"] { background-color: var(--tdx-dark-surface) !important; }
            html body [data-tdx-tone~="control"] { background-color: var(--tdx-dark-chrome) !important; }
            html body [data-tdx-tone~="control"]:is(:hover, :focus-visible, [aria-expanded=true]) {
                background-color: #3b4250 !important;
            }
            html body [data-tdx-tone~="text"] {
                color: var(--tdx-dark-text) !important;
                -webkit-text-fill-color: currentColor !important;
            }
            html body [data-tdx-tone~="heading"] {
                color: ${ICON_GRAY} !important;
                -webkit-text-fill-color: currentColor !important;
            }
            html body [data-tdx-tone~="border"] { border-color: var(--tdx-dark-border) !important; }

            ::-webkit-scrollbar-track { background-color: var(--tdx-dark-surface) !important; }
            ::-webkit-scrollbar-thumb { background-color: var(--tdx-dark-border) !important; }
            ::-webkit-scrollbar-thumb:hover { background-color: ${ICON_GRAY} !important; }

            html,
            body,
            .tdx-main-container,
            .tdx-navigation-tabs__home-tab--active {
                background-color: var(--tdx-dark-surface) !important;
            }

            html {
                color: var(--tdx-dark-text);
            }

            body {
                color: ${HEADER_GRAY} !important;
            }

            body:has(.tdx-main-container, .tdx-header-container) {
                background-color: var(--tdx-dark-chrome) !important;
            }

            .tdx-navigation-tab-bar,
            #tabContainer {
                background-color: var(--tdx-dark-chrome) !important;
            }

            #tabContainer > .tdx-navigation-tabs__tab,
            .tdx-navigation-tabs__current-tabs-button,
            .tdx-navigation-tabs__current-tabs-dropdown > .tdx-dropdown__selected,
            #viewApplicationsButton {
                background-color: var(--tdx-dark-chrome) !important;
            }

            #tabContainer > .tdx-navigation-tabs__tab.tdx-navigation-tabs__tab--active,
            #tabContainer > .tdx-navigation-tabs__home-tab:is(:hover, :focus-within, .tdx-navigation-tabs__home-tab--active),
            #tabContainer > .tdx-navigation-tabs__tab:is(:hover, :focus-within, [aria-selected="true"], :has([role="tab"][aria-selected="true"])) {
                background-color: var(--tdx-dark-surface) !important;
            }

            .tdx-navigation-tab-bar .tdx-navigation-tabs__current-tabs-button,
            .tdx-navigation-tab-bar .tdx-navigation-tabs__current-tabs-dropdown,
            .tdx-navigation-tab-bar .tdx-navigation-tabs__current-tabs-dropdown :is(button, .tdx-dropdown__selected),
            #viewApplicationsButton {
                background: var(--tdx-dark-chrome) !important;
                border-color: rgba(110, 122, 145, 0.24) !important;
            }

            .tdx-navigation-tab-bar .tdx-navigation-tabs__current-tabs-button::before,
            .tdx-navigation-tab-bar .tdx-navigation-tabs__current-tabs-dropdown > .tdx-dropdown__selected::before {
                background: transparent !important;
            }

            #notificationIcon.tdx-icon__encircled {
                background-color: var(--tdx-dark-surface) !important;
            }

            [aria-label="Change Dashboard"] > .tdx-dropdown__selected {
                color: ${ICON_GRAY} !important;
                -webkit-text-fill-color: ${ICON_GRAY} !important;
            }

            [aria-label="Change Dashboard"]:is(:hover, :focus-within, [aria-expanded="true"]),
            [aria-label="Change Dashboard"]:is(:hover, :focus-within, [aria-expanded="true"]) > .tdx-dropdown__selected,
            [aria-label="Change Dashboard"] > .tdx-dropdown__selected:is(:hover, :focus-visible) {
                background-color: var(--tdx-dark-chrome) !important;
            }

            ${dashboardDropdown} {
                background: ${CONTROL_BG} !important;
                border-color: ${CONTROL_BG} !important;
            }

            ${dashboardDropdown},
            ${dashboardDropdown} > :is(.tdx-icon, span, .tdx-no-pointer-events),
            .tdx-control-bar--filter :is(.tdx-dropdown__selected, .tdx-dropdown__selected *, [role="combobox"], filter-builder button, filter-builder button *),
            .tdx-control-bar--filter #filter-builder :is(button, button *, [role="button"], [role="button"] *),
            .tdx-dashboard .k-grid .k-table-th :is(a, button, .k-link, .k-link *),
            .tdx-workmgmt-container__header :is(button, button *) {
                color: ${HEADER_GRAY} !important;
                -webkit-text-fill-color: ${HEADER_GRAY} !important;
                fill: ${HEADER_GRAY} !important;
            }

            .tdx-control-bar--filter :is(.tdx-dropdown__selected, .tdx-dropdown__selected *, #filter-builder button, #filter-builder button *) {
                --tdx-primary: ${HEADER_GRAY} !important;
            }

            body.tdx-single-page-container--framed:has(.tdx-workmgmt-feed-widget-container__iframe),
            .tdx-dashboard__widget-container:has(> .tdx-workmgmt-feed-widget-container__iframe) {
                background-color: var(--tdx-dark-surface) !important;
            }

            .tdx-dashboard__widget-container > .tdx-workmgmt-feed-widget-container__iframe {
                border-radius: inherit !important;
            }

            /* TDNext ticket and inventory pages share a fixed header. */
            ${fixedHeader} {
                background: var(--tdx-dark-surface) !important;
            }

            ${fixedToolbar},
            ${fixedToolbar} .btn {
                background: var(--tdx-dark-chrome) !important;
                border-color: transparent !important;
                box-shadow: none !important;
            }

            ${fixedToolbar} :is(.btn, .btn *, .nav-pills > li > a, .nav-pills > li > a *) {
                color: ${HEADER_GRAY} !important;
                -webkit-text-fill-color: currentColor !important;
                fill: currentColor !important;
            }

            ${fixedToolbar} :is(.btn, .nav-pills > li > a):is(:hover, :focus-visible, [aria-expanded="true"]) {
                background: #3b4250 !important;
            }

            #thTicket_spnTitle,
            #upGrid:has(${resultsGrid}) h1,
            #upGrid:has(${resultsGrid}) h1 span {
                color: ${ICON_GRAY} !important;
                -webkit-text-fill-color: currentColor !important;
            }

            ${resultsGrid} :is(thead, .TDGridHeader, th, th a) {
                background-color: var(--tdx-dark-surface) !important;
            }

            ${resultsGrid} :is(th, th *) {
                color: ${LABEL_GRAY} !important;
                -webkit-text-fill-color: currentColor !important;
                fill: currentColor !important;
            }

            ${resultsGrid},
            ${resultsGrid} :is(tr, th, td) {
                border-color: #312c49 !important;
            }

            ${resultsGrid} tbody td,
            ${resultsGrid} tbody td > span:not([onclick], [role="button"], .badge, .status, .label) {
                color: ${HEADER_GRAY} !important;
                -webkit-text-fill-color: currentColor !important;
            }

            ${resultsGrid} tbody tr:hover > td {
                background-color: #2f343d !important;
            }

            ${resultsGrid} tbody tr:is(.selected, [aria-selected="true"], :has(input:checked)) > td {
                background-color: #384358 !important;
            }

            /* Ticket detail, including the requestor and attachment cards. */
            ${ticketDetail} #divHeader :is(.copyButton, .nav-tabs > li > a) {
                background: var(--tdx-dark-surface) !important;
                border-color: #3b4250 !important;
                box-shadow: none !important;
            }

            ${ticketDetail} #divHeader :is(.copyButton, .copyButton *, .nav-tabs a, .nav-tabs a *) {
                color: ${HEADER_GRAY} !important;
                -webkit-text-fill-color: currentColor !important;
            }

            ${ticketDetail} #divHeader :is(.copyButton:hover, .nav-tabs > li.active > a, .nav-tabs > li > a:hover) {
                background: var(--tdx-dark-chrome) !important;
                border-color: var(--tdx-dark-border) !important;
            }

            #thTicket_lblStatus.status-danger {
                background: #60001c !important;
                color: #ff90a8 !important;
                -webkit-text-fill-color: currentColor !important;
            }

            .js-open-monitor .btn:is(:hover, :focus-visible, :active) {
                background: var(--tdx-dark-chrome) !important;
                border-color: var(--tdx-dark-border) !important;
            }

            #upHeader .js-open-monitor .label-success {
                background: #105735 !important;
                color: #91e6b6 !important;
                -webkit-text-fill-color: currentColor !important;
            }

            ${ticketDetail} #divContent :is(.panel, .panel-heading, .panel-body, .panel-footer, .modal-dialog) {
                background: var(--tdx-dark-surface) !important;
                border-color: #312c49 !important;
                color: var(--tdx-dark-text) !important;
            }

            ${ticketDetail} #divContent :is(h2, .panel-title) {
                color: ${HEADER_GRAY} !important;
                border-color: #312c49 !important;
            }

            ${ticketDetail} #divContent :is(.disp-group, .disp-group > div, .media-body, .js-attachments-body, .js-attachments-header),
            ${ticketDetail} .disp-group > div span:not(.control-label, .label, a *, button *, [role="button"] *) {
                color: var(--tdx-dark-text) !important;
                -webkit-text-fill-color: currentColor !important;
            }

            ${ticketDetail} .profile-image.initials {
                background-color: #353b46 !important;
                color: #bbc8e0 !important;
            }

            ${ticketDetail} #divAttachments .alert-info {
                background-color: #0b495e !important;
                border-color: #0b495e !important;
                color: #86dcf5 !important;
            }

            .feed .nav-pills > .nav-item > button.btn-default {
                background: ${CONTROL_BG} !important;
                border-color: ${CONTROL_BG} !important;
                box-shadow: none !important;
            }

            .feed .nav-pills > .nav-item > button.btn-default.active {
                border-color: ${ICON_GRAY} !important;
            }

            .feed .feed-child-box,
            .feed .feed-item-text pre {
                background-color: var(--tdx-dark-chrome) !important;
                color: var(--tdx-dark-text) !important;
                border-color: var(--tdx-dark-border) !important;
            }

            .feed .feed-child-box :is(.feed-participant-name, .feed-item-text) {
                color: var(--tdx-dark-text) !important;
            }

            .feed .feed-child-box .reply-context {
                color: ${HEADER_GRAY} !important;
            }

            .tdx-leftnav .tdx-leftnav__container {
                background-color: var(--tdx-dark-surface) !important;
                border-color: rgba(110, 122, 145, 0.2) !important;
            }

            .tdx-leftnav .tdx-leftnav__link {
                background-color: transparent !important;
            }

            .tdx-leftnav .tdx-leftnav__link:not(:hover, :focus-visible, .tdx-leftnav__item--active > .tdx-leftnav__item-option > a) {
                color: ${ICON_GRAY} !important;
                -webkit-text-fill-color: ${ICON_GRAY} !important;
            }

            .tdx-leftnav .tdx-leftnav__link span {
                color: inherit !important;
                -webkit-text-fill-color: inherit !important;
            }

            .tdx-leftnav .tdx-leftnav__item--active > .tdx-leftnav__item-option > .tdx-leftnav__link,
            .tdx-leftnav .tdx-leftnav__link:is(:hover, :focus-visible) {
                background-color: var(--tdx-dark-chrome) !important;
            }

            .tdx-workmgmt-container__header--headline .tdx-headline {
                color: ${ICON_GRAY} !important;
                -webkit-text-fill-color: ${ICON_GRAY} !important;
            }

            /* Wide dashboard tables scroll on the grid itself. Keep edge columns readable. */
            .tdx-dashboard :is(.tdx-table-fade-left, .tdx-table-fade-right) {
                background-image: none !important;
                pointer-events: none !important;
            }

            .tdx-dashboard .k-grid.k-overflow-x-auto::-webkit-scrollbar-track {
                background-color: var(--tdx-dark-chrome) !important;
            }

            .tdx-dashboard .k-grid.k-overflow-x-auto::-webkit-scrollbar-thumb {
                background-color: var(--tdx-dark-border) !important;
                border-width: 3px !important;
            }

            .tdx-dashboard .k-grid.k-overflow-x-auto::-webkit-scrollbar-thumb:hover {
                background-color: ${ICON_GRAY} !important;
            }

            :is(.tdx-main-container, .k-grid-content, .tdx-leftnav__menu) {
                scrollbar-color: var(--tdx-dark-border) var(--tdx-dark-surface);
            }

            :is(.tdx-main-container, .k-grid-content, .tdx-leftnav__menu)::-webkit-scrollbar-track {
                background-color: var(--tdx-dark-surface);
            }

            :is(.tdx-main-container, .k-grid-content, .tdx-leftnav__menu)::-webkit-scrollbar-thumb {
                background-color: var(--tdx-dark-border);
            }

            ::selection {
                background-color: #004daa;
                color: #e8e6e3;
            }

            :is(input:not([type]), input[type="text"], input[type="search"], input[type="email"],
                input[type="password"], input[type="url"], input[type="tel"], input[type="number"],
                input[type="date"], input[type="datetime-local"], input[type="time"], textarea, select) {
                background-color: var(--tdx-dark-surface) !important;
                border-color: var(--tdx-dark-border);
                color: var(--tdx-dark-text);
            }

            :is(.form-control, .form-select, .k-input, .k-picker) {
                background-color: var(--tdx-dark-surface) !important;
                border-color: #4b5362 !important;
                color: ${TITLE_GRAY} !important;
            }

            /* CKEditor uses a dark image sprite for the formatting tools. */
            .cke_top :is(.cke_toolgroup, .cke_combo_button, .cke_button) {
                background: var(--tdx-dark-chrome) !important;
                border-color: var(--tdx-dark-border) !important;
                box-shadow: none !important;
            }

            .cke_top .cke_button .cke_button_icon {
                filter: invert(1) grayscale(1) brightness(1.2) !important;
                opacity: 1 !important;
            }

            .cke_top .cke_button_disabled .cke_button_icon {
                opacity: 0.5 !important;
            }

            .cke_top :is(.cke_combo_text, .cke_button_label) {
                color: #dce2ec !important;
                -webkit-text-fill-color: currentColor !important;
                text-shadow: none !important;
            }

            .cke_top :is(.cke_combo_arrow, .cke_button_arrow) {
                border-top-color: #c5cedd !important;
            }

            .cke_top :is(.cke_button:not(.cke_button_disabled), .cke_combo_button):is(:hover, :focus-visible) {
                background: #424c5e !important;
            }

            .cke_top :is(.cke_button.cke_button_on, .cke_combo_on .cke_combo_button) {
                background: #385679 !important;
            }

            ::placeholder {
                color: #8c95a7 !important;
            }

            :is(.dropdown-menu, [role="menu"], .modal-content, .k-popup, .k-menu-popup, .k-window-content) {
                background-color: var(--tdx-dark-surface) !important;
                border-color: rgba(110, 122, 145, 0.2) !important;
                color: ${TITLE_GRAY} !important;
            }

            /* TDX paints both rows and links, sometimes inside extra wrappers. */
            html body :is(.dropdown-menu, [role="menu"])
                :is(li:not(.divider, [role="separator"]), li > a, li > button, .dropdown-item, [role="menuitem"]) {
                background-color: var(--tdx-dark-surface) !important;
            }

            html body :is(.dropdown-menu, [role="menu"])
                :is(li > a, li > button, .dropdown-item, [role="menuitem"]):is(:hover, :focus, .active, li.active > *):not(:disabled, .disabled, .disabled *, [aria-disabled="true"]) {
                background-color: #3b4250 !important;
                color: var(--tdx-dark-text) !important;
                -webkit-text-fill-color: currentColor !important;
            }

            :is(.k-grid, .k-grid-content, .k-pager, .tdx-control-bar--filter) {
                background-color: var(--tdx-dark-surface) !important;
                color: ${HEADER_GRAY} !important;
            }

            .k-grid-header {
                background-color: #2c313a !important;
                color: #939cad !important;
            }

            .k-grid :is(.k-table-th, th.k-header) {
                background-color: var(--tdx-dark-surface) !important;
                color: #7f899d !important;
            }

            .k-grid :is(.k-table-tbody, .k-grid-content tbody) > tr {
                --tdx-dark-row: var(--tdx-dark-surface);
                background-color: var(--tdx-dark-row) !important;
                color: ${HEADER_GRAY} !important;
            }

            .k-grid :is(.k-table-tbody, .k-grid-content tbody) > tr > td {
                background-color: var(--tdx-dark-row) !important;
                border-color: #312c49 !important;
                color: inherit !important;
            }

            .k-grid :is(.k-table-tbody, .k-grid-content tbody) > tr:is(:hover, .k-hover) {
                --tdx-dark-row: #2f343d;
            }

            .k-grid :is(.k-table-tbody, .k-grid-content tbody) > tr:is(.k-selected, .k-state-selected, [aria-selected="true"]) {
                --tdx-dark-row: #36465c;
            }

            .k-pager.k-grid-pager .k-pager-numbers-wrap button.k-button,
            .k-pager :is(button.k-pager-nav, .k-pager-numbers .k-button, .k-picker, .k-input-button) {
                --tdx-pager-button-bg: var(--tdx-dark-surface);
                background: var(--tdx-pager-button-bg) !important;
                border-color: transparent !important;
                box-shadow: none !important;
            }

            .k-pager.k-grid-pager .k-pager-numbers-wrap button.k-button:is(.k-selected, .k-state-selected, [aria-current="page"], :enabled:not(.k-disabled, [aria-disabled="true"]):hover, :focus-visible),
            .k-pager.k-grid-pager :is(.k-pager-nav, .k-pager-numbers .k-button, .k-input-button):is(.k-selected, .k-state-selected, [aria-current="page"]),
            .k-pager.k-grid-pager :is(.k-pager-nav, .k-pager-numbers .k-button, .k-input-button):not(:disabled, .k-disabled, [aria-disabled="true"]):is(:hover, :focus-visible, :active) {
                --tdx-pager-button-bg: var(--tdx-dark-chrome);
            }

            .k-pager :is(button.k-pager-nav, .k-pager-first, .k-pager-last, .k-pager-prev, .k-pager-next) {
                appearance: none;
            }

            .k-pager :is(.k-pager-nav, .k-pager-first, .k-pager-last, .k-pager-prev, .k-pager-next, .k-input-button)::before {
                background: transparent !important;
            }

            .k-pager :is(.k-pager-nav, .k-pager-first, .k-pager-last, .k-pager-prev, .k-pager-next, .k-input-button),
            .k-pager :is(.k-pager-nav, .k-pager-first, .k-pager-last, .k-pager-prev, .k-pager-next, .k-input-button) * {
                color: ${HEADER_GRAY} !important;
                -webkit-text-fill-color: ${HEADER_GRAY} !important;
                fill: currentColor !important;
            }

            .k-button-solid-base:not(:hover, :active, .k-selected) {
                background-color: #2c3039;
                border-color: rgba(110, 122, 145, 0.08);
                color: #939cad;
            }

            .tdx-chart svg text,
            tdx-chart svg text {
                fill: ${TITLE_GRAY};
            }

            .tdx-dashboard .k-chart {
                background-color: var(--tdx-dark-surface) !important;
            }

            /* Kendo draws the chart and plot backgrounds before the data groups. */
            .tdx-dashboard .k-chart svg > g > :is(path, rect):nth-child(-n+2)[fill]:not([fill="none"], [fill="transparent"]):is(:not([stroke]), [stroke="none"]) {
                fill: var(--tdx-dark-surface) !important;
            }

            .tdx-dashboard .k-chart svg text {
                fill: ${TITLE_GRAY} !important;
            }

            .tdx-dashboard .k-chart svg path[fill="none"][stroke="rgba(0, 0, 0, 0.08)"] {
                stroke: rgba(171, 178, 191, 0.08);
            }

            .tdx-dashboard .k-chart svg [fill="#00608a" i],
            .tdx-dashboard .k-chart svg [fill="rgb(0, 96, 138)"],
            .tdx-dashboard .k-chart svg [fill="rgb(0, 77, 110)"] {
                fill: #48c8ff !important;
            }
        }
    
        .tdx-leftnav-toggle .tdx-icon__encircled--active,
        .tdx-leftnav-toggle .tdx-icon__encircled.tdx-icon__encircled--active {
            background-color: ${DODGER_BLUE} !important;
            background-image: none !important;
            border-color: ${DODGER_BLUE} !important;
        }
    

        #notificationIcon.tdx-icon__encircled {
                color: transparent !important;
                -webkit-text-fill-color: transparent !important;
                font-size: 0 !important;
                line-height: 0 !important;
                overflow: hidden !important;
            }
    
            #notificationIcon.tdx-icon__encircled > *,
            #notificationIcon.tdx-icon__encircled span,
            #notificationIcon.tdx-icon__encircled i,
            #notificationIcon.tdx-icon__encircled svg {
                display: none !important;
            }
    
            #notificationIcon.tdx-icon__encircled::before {
                content: ${NOTIFICATION_ICON_SVG} !important;
                width: 14px !important;
                height: 14px !important;
                display: inline-block !important;
                line-height: 1 !important;
                font-size: 14px !important;
                vertical-align: middle !important;
            }
    
            #notificationIcon.tdx-icon__encircled::after {
                content: none !important;
                display: none !important;
            }
    
        a,
        a:link,
        a:visited,
        .btn-link,
        .btn-link *,
        .text-primary,
        .text-primary *,
        [role="button"],
        [role="button"] *,
        [class*="link"],
        [class*="link"] *,
        [class*="Link"],
        [class*="Link"] *,
        [href],
        [href] *,
        [onclick],
        [onclick] * {
            color: ${DODGER_BLUE} !important;
            -webkit-text-fill-color: ${DODGER_BLUE} !important;
            fill: ${DODGER_BLUE} !important;
            text-decoration-color: ${DODGER_BLUE} !important;
        }
    
        [role="tablist"] [role="tab"],
        [role="tablist"] [role="tab"] *,
        .nav-tabs > li > a,
        .nav-tabs > li > a *,
        .tab-bar a,
        .tab-bar a * {
            color: ${DODGER_BLUE} !important;
            -webkit-text-fill-color: ${DODGER_BLUE} !important;
            fill: ${DODGER_BLUE} !important;
        }
    
        [role="tablist"] i,
        [role="tablist"] i::before,
        [role="tablist"] svg,
        [role="tablist"] svg *,
        [role="tablist"] .fa,
        [role="tablist"] .fa::before,
        [role="tablist"] .fas,
        [role="tablist"] .fas::before,
        [role="tablist"] .far,
        [role="tablist"] .far::before,
        [role="tablist"] .glyphicon,
        [role="tablist"] .glyphicon::before,
        .nav-tabs i,
        .nav-tabs i::before,
        .nav-tabs svg,
        .nav-tabs svg *,
        .tab-bar i,
        .tab-bar i::before,
        .tab-bar svg,
        .tab-bar svg * {
            color: ${ICON_GRAY} !important;
            -webkit-text-fill-color: ${ICON_GRAY} !important;
            fill: ${ICON_GRAY} !important;
            stroke: ${ICON_GRAY} !important;
        }
    
        header [aria-label="Home"],
        header [aria-label="Home"] *,
        header [title="Home"],
        header [title="Home"] *,
        header a[href*="/TDWorkManagement/"] i,
        header a[href*="/TDWorkManagement/"] i::before,
        header a[href*="/TDNext/Home/"] i,
        header a[href*="/TDNext/Home/"] i::before,
        .tdx-header [aria-label="Home"],
        .tdx-header [aria-label="Home"] *,
        nav [aria-label="Home"],
        nav [aria-label="Home"] *,
        #tabContainer #homeTab,
        #tabContainer #homeTab *,
        #tabContainer .tdx-navigation-tabs__home-tab,
        #tabContainer .tdx-navigation-tabs__home-tab *,
        #tabContainer .tdx-icon--home-on,
        #tabContainer .tdx-icon--home-on::before,
        #tabContainer .tdx-icon--home-off,
        #tabContainer .tdx-icon--home-off::before {
            color: ${ICON_GRAY} !important;
            -webkit-text-fill-color: ${ICON_GRAY} !important;
            fill: ${ICON_GRAY} !important;
            stroke: ${ICON_GRAY} !important;
        }
    
    
        #tabContainer #homeTab .tdx-icon--home-on,
        #tabContainer #homeTab .tdx-icon--home-off,
        #tabContainer #homeTab .tdx-icon--home {
            content: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 576 512'%3E%3Cpath fill='%23889fc7' d='M575.8 255.5c0 18-15 32.1-32 32.1h-32l.7 160.2c0 35.5-28.8 64.2-64.2 64.2H384c-35.3 0-64-28.7-64-64v-64c0-17.7-14.3-32-32-32s-32 14.3-32 32v64c0 35.3-28.7 64-64 64H128.1c-35.5 0-64.2-28.8-64.2-64.2l.7-160.2h-32c-18 0-32-14-32-32.1 0-9 3-17 10-24L266.4 8c6-5.3 13.7-8 21.6-8s15.6 2.7 21.6 8L565.7 231.5c7 7 10.1 15 10.1 24z'/%3E%3C/svg%3E") !important;
            width: 14px !important;
            height: 14px !important;
            display: inline-block !important;
        }
    
        header h1,
        header h1 *,
        header a[href*="umich.edu"],
        header a[href*="umich.edu"] *,
        .tdx-header h1,
        .tdx-header h1 *,
        .app-header h1,
        .app-header h1 *,
        button[aria-label*="View Applications"],
        button[aria-label*="View Applications"] *,
        button[title*="View Applications"],
        button[title*="View Applications"] *,
        [aria-label*="View Applications"],
        [aria-label*="View Applications"] * {
            color: ${TITLE_GRAY} !important;
            -webkit-text-fill-color: ${TITLE_GRAY} !important;
            fill: ${TITLE_GRAY} !important;
        }
    
        button.btn-primary.dropdown-toggle,
        button.dropdown-toggle.btn-primary,
        .btn-group > button.btn-primary,
        .tdx-toolbar button.btn-primary,
        .toolbar button.btn-primary,
        [aria-label="New"],
             [title="New"] {
            background-color: ${DODGER_BLUE} !important;
            border-color: ${DODGER_BLUE} !important;
            color: ${HEADER_GRAY} !important;
                 -webkit-text-fill-color: ${HEADER_GRAY} !important;
                 fill: ${HEADER_GRAY} !important;
        }
    
        button.btn-primary.dropdown-toggle:hover,
        button.dropdown-toggle.btn-primary:hover,
        .btn-group > button.btn-primary:hover,
        .tdx-toolbar button.btn-primary:hover,
        .toolbar button.btn-primary:hover,
        [aria-label="New"]:hover,
        [title="New"]:hover,
        [aria-label="New Asset"]:hover,
        [title="New Asset"]:hover,
             [aria-label="Add"]:hover,
             [title="Add"]:hover,
             button[aria-label="Add"]:hover,
             button[title="Add"]:hover,
             [aria-label="Update"]:hover,
             [title="Update"]:hover,
             button[aria-label="Update"]:hover,
             button[title="Update"]:hover,
                  [aria-label="Run Report"]:hover,
                  [title="Run Report"]:hover,
                  button[aria-label="Run Report"]:hover,
                  button[title="Run Report"]:hover,
                  [aria-label*="Page Size"]:hover,
                  [title*="Page Size"]:hover,
                  button[aria-label*="Page Size"]:hover,
                  button[title*="Page Size"]:hover,
        button[aria-label="New Asset"]:hover,
        button[title="New Asset"]:hover {
            background-color: #187bcd !important;
            border-color: #187bcd !important;
        }
    
        button[aria-label="Actions"],
        button[title="Actions"],
        button[aria-label*="My Saved Searches"],
        button[title*="My Saved Searches"],
        button[aria-label*="Saved Searches"],
        button[title*="Saved Searches"],
        button[aria-label*="Group By"],
        button[title*="Group By"],
        button[aria-label*="Configure Grid"],
        button[title*="Configure Grid"],
        button[aria-label="New"],
             button[title="New"],
             button[aria-label="New Asset"],
             button[title="New Asset"],
                  button[aria-label="Add"],
                  button[title="Add"],
                       button[aria-label="Update"],
                       button[title="Update"],
                            button[aria-label="Run Report"],
                            button[title="Run Report"],
                            button[aria-label*="Page Size"],
                            button[title*="Page Size"],
             [role="button"][aria-label="Actions"],
        [role="button"][title="Actions"],
        [role="button"][aria-label*="My Saved Searches"],
        [role="button"][title*="My Saved Searches"],
        [role="button"][aria-label*="Saved Searches"],
        [role="button"][title*="Saved Searches"],
        [role="button"][aria-label*="Group By"],
        [role="button"][title*="Group By"],
        [role="button"][aria-label*="Configure Grid"],
        [role="button"][title*="Configure Grid"],
        [role="button"][aria-label="New"],
        [role="button"][title="New"],
        [aria-label="Actions"].btn,
        [title="Actions"].btn,
        [aria-label*="My Saved Searches"].btn,
        [title*="My Saved Searches"].btn,
        [aria-label*="Saved Searches"].btn,
        [title*="Saved Searches"].btn,
        [aria-label*="Group By"].btn,
        [title*="Group By"].btn,
        [aria-label*="Configure Grid"].btn,
        [title*="Configure Grid"].btn,
        [aria-label="New"].btn,
        [title="New"].btn {
            background-color: ${CONTROL_BG} !important;
            background-image: none !important;
            border-color: ${CONTROL_BG} !important;
        }
    
            button[aria-label="Actions"],
                button[title="Actions"],
                [role="button"][aria-label="Actions"],
                [role="button"][title="Actions"],
                [aria-label="Actions"].btn,
                [title="Actions"].btn {
                    background-color: #252930 !important;
                    background-image: none !important;
                    border: 1px solid #616b7f !important;
                    color: ${DODGER_BLUE} !important;
                    -webkit-text-fill-color: ${DODGER_BLUE} !important;
                    fill: ${DODGER_BLUE} !important;
                    box-shadow: none !important;
                    }
    
                    button[aria-label="Edit Saved Searches"],
                    button[title="Edit Saved Searches"],
                    [role="button"][aria-label="Edit Saved Searches"],
                    [role="button"][title="Edit Saved Searches"],
                    [aria-label="Edit Saved Searches"].btn,
                    [title="Edit Saved Searches"].btn {
                        background-color: #2e333c !important;
                        background-image: none !important;
                        border: 1px solid #2e333c !important;
                        box-shadow: none !important;
                    }
            
                    button[aria-label="Actions"] *,
                button[title="Actions"] *,
                [role="button"][aria-label="Actions"] *,
                [role="button"][title="Actions"] *,
                [aria-label="Actions"].btn *,
                [title="Actions"].btn * {
                    color: ${DODGER_BLUE} !important;
                    -webkit-text-fill-color: ${DODGER_BLUE} !important;
                    fill: ${DODGER_BLUE} !important;
                }
             
                 button[aria-label="Run Report"],
             button[title="Run Report"],
             button[aria-label="Run Report"] *,
             button[title="Run Report"] *,
             button[aria-label*="Page Size"],
             button[title*="Page Size"],
             button[aria-label*="Page Size"] *,
             button[title*="Page Size"] * {
                 color: ${DODGER_BLUE} !important;
                 -webkit-text-fill-color: ${DODGER_BLUE} !important;
                 fill: ${DODGER_BLUE} !important;
             }
         
             h2,
        h3,
        dt,
        label,
        strong,
        b,
        span.control-label,
        .control-label,
        .field-label,
        .detail-label,
        .form-label,
        .text-muted,
        .muted,
        [class*="field-label"],
        [class*="detail-label"],
        [class*="field-name"],
        [class*="detail-name"],
        [class*="attribute"],
        [class*="metadata"] {
            color: ${LABEL_GRAY} !important;
            -webkit-text-fill-color: ${LABEL_GRAY} !important;
            fill: ${LABEL_GRAY} !important;
        }
    
        dt,
        label,
        span.control-label,
        .control-label,
        .field-label,
        .detail-label,
        .form-label,
        [class*="Field"],
        [class*="field"],
        [class*="Detail"],
        [class*="detail"] {
            background-color: transparent !important;
            background-image: none !important;
            box-shadow: none !important;
        }
    
        #divButtons button,
            #divButtons input[type="button"],
            #divButtons input[type="submit"],
            #divButtons .btn,
            #divButtonsContainer button,
        #divButtonsContainer input[type="button"],
        #divButtonsContainer input[type="submit"],
        #divButtonsContainer .btn {
            background-color: ${CONTROL_BG} !important;
            background-image: none !important;
            border-color: ${CONTROL_BG} !important;
                color: ${DODGER_BLUE} !important;
                -webkit-text-fill-color: ${DODGER_BLUE} !important;
                fill: ${DODGER_BLUE} !important;
        }
    
            input[type="checkbox"] {
                accent-color: ${DODGER_BLUE} !important;
            }
    
                input#noAssociation[type="radio"] {
                    accent-color: ${DODGER_BLUE} !important;
                }
    
            button[aria-label*="Comment"],
        button[title*="Comment"],
        button[aria-label*="Like"],
        button[title*="Like"],
        button[aria-label*="More Feed Entry Actions"],
        button[title*="More"],
        button.btn-link,
        button.btn-link *,
        .feed-entry-actions button,
        .feed-entry-actions button *,
        [class*="feed"] button[onclick],
        [class*="feed"] button[onclick] *,
        [class*="Feed"] button[onclick],
        [class*="Feed"] button[onclick] *,
        #assetFeed .feed-actions button.btn-link,
        #assetFeed .feed-actions button.btn-link *,
        #assetFeed .feed-actions [class~="btn-link"],
        #assetFeed .feed-actions [class~="btn-link"] * {
            color: ${DODGER_BLUE} !important;
            -webkit-text-fill-color: ${DODGER_BLUE} !important;
            fill: ${DODGER_BLUE} !important;
            text-decoration-color: ${DODGER_BLUE} !important;
        }
    
        tdx-chart svg g[aria-label*="%"] rect,
        .tdx-chart svg g[aria-label*="%"] rect,
        .chart-container svg g[aria-label*="%"] rect,
        svg g[aria-label*="%"] rect,
        tdx-chart svg g:has(> text):has(> path) > rect,
        .tdx-chart svg g:has(> text):has(> path) > rect,
        .chart-container svg g:has(> text):has(> path) > rect {
            fill: ${PANEL_BG} !important;
            stroke: ${PANEL_BG} !important;
        }
    
        .tdx-dashboard .k-chart svg g > path[stroke-width="0"][fill-opacity="0.6"] {
            fill-opacity: 0 !important;
            stroke-opacity: 0 !important;
        }
    `;
    
    const feedCss = `
            a,
            a:link,
            a:visited,
            button,
            .btn-link,
            .text-primary,
            [role="button"],
            [class*="link"],
            [class*="Link"],
            [href],
            [onclick],
            a *,
            button *,
            .btn-link *,
            .text-primary *,
            [role="button"] *,
            [class*="link"] *,
            [class*="Link"] *,
            [href] *,
            [onclick] * {
            color: ${DODGER_BLUE} !important;
            -webkit-text-fill-color: ${DODGER_BLUE} !important;
            fill: ${DODGER_BLUE} !important;
            text-decoration-color: ${DODGER_BLUE} !important;
            }
        
                    input[type="checkbox"] {
                        accent-color: ${DODGER_BLUE} !important;
                    }
                   `;

    const searchCss = `
        @media screen {
            .tdx-searchbar__textbox {
                background-color: ${PANEL_BG} !important;
                color: ${TITLE_GRAY} !important;
            }

            .tdx-searchbar__textbox:not(:focus) {
                border-color: rgba(110, 122, 145, 0.2) !important;
            }

            :host(#globalSearchBar) .tdx-searchbar__textbox {
                background-color: #343943 !important;
            }

            .tdx-searchbar__textbox::placeholder,
            .tdx-searchbar__icon {
                color: #8c95a7 !important;
            }
        }
    `;
    
    function looksLikeTdxDocument(doc) {
        const url = doc?.URL || "";
        return url.startsWith("about:srcdoc") ||
        url.includes("teamdynamix.umich.edu") ||
        Boolean(doc?.querySelector("#appDesktop, #ticketDesktopFeed281, #assetFeed, [href*='teamdynamix.umich.edu']"));
    }
    
    function looksLikeFeedDocument(doc) {
        if (!doc) return false;
        const url = doc.URL || "";
        if (url.startsWith("about:srcdoc")) return true;
        
        return Boolean(
                       doc.querySelector("#ticketDesktopFeed281, #assetFeed") ||
                       doc.querySelector("[aria-label*='Ticketing Feed']") ||
                       doc.body?.textContent?.includes("Ticketing Feed") ||
                       doc.querySelector("a[href*='TicketDet'], button[title*='Comment'], button[title*='Like']")
                       );
    }
    
    function installStyle(doc, id, css, shadowRoot) {
        const root = shadowRoot || doc.head || doc.documentElement;
        if (!root) return;
        
        let style = (shadowRoot || doc).getElementById(id);
        if (!style) {
            style = doc.createElement("style");
            style.id = id;
            root.appendChild(style);
        }
        
        if (style.textContent !== css) style.textContent = css;
    }
    
    function parseRgb(value) {
        const match = value?.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
        if (!match) return null;
        return { r: Number(match[1]), g: Number(match[2]), b: Number(match[3]) };
    }
    
    function isPurple(value) {
        const rgb = parseRgb(value);
        if (!rgb) return false;
        // Blue-gray theme colors have more green than red. Leave those intact.
        return rgb.r >= 60 && rgb.r >= rgb.g && rgb.b >= 85 && rgb.b - rgb.g > 5;
    }
    
    function isLabelLike(element) {
        const tag = element.tagName?.toLowerCase() || "";
        const label = `${element.id || ""} ${element.className || ""}`.toLowerCase();
        // "homeTab" contains the letters "meta" but is a navigation tab.
        if (element.matches("#tabContainer > .tdx-navigation-tabs__home-tab")) return false;
        return tag === "dt" || tag === "label" ||
        element.matches("span.control-label, .control-label, .field-label, .detail-label, .form-label") ||
        label.includes("field") || label.includes("detail") || label.includes("meta") || label.includes("label");
    }
    
    function normalizeControlText(text) {
        return (text || "").replace(/\s+/g, " ").trim();
    }
    
    function isTargetControlLabel(text) {
        return /^(Actions|My Saved Searches|Edit Saved Searches|Group By:\s*None|Configure Grid|New|New Asset|Add|Update|Run Report|Page Size:\s*30(?:\s+30)?)$/i.test(normalizeControlText(text));
    }
    
    // Keep only the declarations we changed. TDX may update other inline
    // properties (or replace our values) while the theme is running.
    const originalStyles = new WeakMap();
    function paint(element, property, value) {
        let changes = originalStyles.get(element);
        if (!changes) {
            changes = new Map();
            originalStyles.set(element, changes);
            element.setAttribute("data-tdx-painted", "");
        }
        const style = element.style;
        const previous = changes.get(property);
        if (!previous || style.getPropertyValue(property) !== previous.applied ||
            style.getPropertyPriority(property) !== "important") {
            changes.set(property, {
                value: style.getPropertyValue(property),
                priority: style.getPropertyPriority(property)
            });
        }
        style.setProperty(property, value, "important");
        changes.get(property).applied = style.getPropertyValue(property);
    }

    function restorePaint(element) {
        const style = element.style;
        for (const [property, old] of originalStyles.get(element) || []) {
            if (style.getPropertyValue(property) === old.applied &&
                style.getPropertyPriority(property) === "important") {
                style.setProperty(property, old.value, old.priority);
            }
        }
        originalStyles.delete(element);
        element.removeAttribute("data-tdx-painted");
    }

    function repaintNamedControls(doc) {
        if (!looksLikeTdxDocument(doc)) return;
        
        const selector = "button, a, [role='button'], .btn, .dropdown-toggle, [aria-haspopup], [aria-label], [title], span, div";
        for (const element of doc.querySelectorAll(selector)) {
            const label = normalizeControlText([
                element.getAttribute("aria-label"),
                element.getAttribute("title"),
                element.textContent
            ].filter(Boolean).join(" "));
            
            if (!isTargetControlLabel(label)) continue;
            // Let the fixed toolbar's CSS handle hover and expanded states.
            if (element.closest(fixedHeader) || element.closest('.dropdown-menu, [role="menu"]')) continue;
            
            const control = element.closest("button, a, [role='button'], .btn, .dropdown-toggle, [aria-haspopup]") || element;
            paint(control, "background-color", CONTROL_BG);
            paint(control, "background-image", "none");
            paint(control, "border-color", CONTROL_BG);
            if (/^Actions$/i.test(label)) {
                paint(control, "background-color", "#252930");
                paint(control, "border-width", "1px");
                paint(control, "border-style", "solid");
                paint(control, "border-color", "#616b7f");
                paint(control, "color", DODGER_BLUE);
                paint(control, "-webkit-text-fill-color", DODGER_BLUE);
                paint(control, "fill", DODGER_BLUE);
                paint(control, "box-shadow", "none");
                for (const child of control.querySelectorAll("*")) {
                    paint(child, "color", DODGER_BLUE);
                    paint(child, "-webkit-text-fill-color", DODGER_BLUE);
                    paint(child, "fill", DODGER_BLUE);
                }
            }
            if (/^Edit Saved Searches$/i.test(label)) {
                paint(control, "background-color", "#2e333c");
                paint(control, "background-image", "none");
                paint(control, "border-width", "1px");
                paint(control, "border-style", "solid");
                paint(control, "box-shadow", "none");
            }
            if (/^(Run Report|Page Size:\s*30(?:\s+30)?)$/i.test(label)) {
                paint(control, "color", DODGER_BLUE);
                paint(control, "-webkit-text-fill-color", DODGER_BLUE);
                paint(control, "fill", DODGER_BLUE);
            }
        }
    }

    function repaintKnowledgeBaseArticleOption(doc) {
        if (!looksLikeTdxDocument(doc)) return;
        
        const noAssociation = doc.querySelector("input#noAssociation[type='radio']");
        if (!noAssociation) return;
        
        paint(noAssociation, "accent-color", DODGER_BLUE);
    }
    
    function repaintHomeIcon(doc) {
        if (!looksLikeTdxDocument(doc)) return;

        for (const element of doc.querySelectorAll("#tabContainer #homeTab, #tabContainer #homeTab *")) {
            paint(element, "color", ICON_GRAY);
            paint(element, "-webkit-text-fill-color", ICON_GRAY);
            paint(element, "fill", ICON_GRAY);
            paint(element, "stroke", ICON_GRAY);

            if (element.matches(".tdx-icon--home-on, .tdx-icon--home-off, .tdx-icon--home")) {
                paint(element, "content", HOME_ICON_SVG);
                paint(element, "width", "14px");
                paint(element, "height", "14px");
                paint(element, "display", "inline-block");
            }
        }
    }

    function repaintRemainingPurple(doc) {
        if (!looksLikeTdxDocument(doc) || !doc.defaultView) return;

        const selector = [
            "h1", "h2", "h3", "h4", "h5", "h6", "th", "dt", "label", "strong", "b",
            "span.control-label", ".control-label", ".field-label", ".detail-label", ".form-label",
            "[role='tab']", "[role='heading']",
            "[class*='Header']", "[class*='header']", "[class*='Heading']", "[class*='heading']",
            "[class*='Title']", "[class*='title']", "[class*='Label']", "[class*='label']",
            "[class*='Field']", "[class*='field']", "[class*='Detail']", "[class*='detail']",
            "[class*='panel']", "[class*='Panel']", "[class*='portlet']", "[class*='Portlet']",
            "[class*='widget']", "[class*='Widget']", "[class*='module']", "[class*='Module']"
        ].join(", ");

        for (const element of doc.querySelectorAll(selector)) {
            if (element.matches("#upHeader .js-open-monitor .label-success")) continue;
            const style = doc.defaultView.getComputedStyle(element);

            if (isLabelLike(element)) {
                paint(element, "background-color", "transparent");
                paint(element, "background-image", "none");
                paint(element, "box-shadow", "none");
            }

            if ((isPurple(style.color) || isPurple(style.webkitTextFillColor)) && !element.closest("a")) {
                const color = isLabelLike(element) ? LABEL_GRAY : HEADER_GRAY;
                paint(element, "color", color);
                paint(element, "-webkit-text-fill-color", color);
                paint(element, "text-decoration-color", color);
            }

            if (!isLabelLike(element) && isPurple(style.backgroundColor) && !neutralLight(style.backgroundColor)) {
                paint(element, "background-color", HEADER_GRAY);
                paint(element, "border-color", HEADER_GRAY);
            }
        }
    }

    function eachReachableDocument(callback) {
        callback(document);
        for (const frame of document.querySelectorAll("iframe")) {
            try {
                if (frame.contentDocument) callback(frame.contentDocument);
            } catch (_) {
                // Cross-origin frames are intentionally ignored.
            }
        }
    }

    const searchBars = "tdx-search-bar#globalSearchBar, .tdx-leftnav tdx-search-bar, .tdx-action-menu-input tdx-search-bar";
    const sessions = new WeakMap();
    function applyStyles(doc) {
        if (!doc || !looksLikeTdxDocument(doc)) return;
        // A frame can be reached both by its parent and its own content script.
        if (doc.documentElement.dataset.tdxThemeObserved && !sessions.has(doc)) return;
        installStyle(doc, PAGE_STYLE_ID, pageCss);
        for (const bar of doc.querySelectorAll(searchBars)) {
            if (bar.shadowRoot) installStyle(doc, SEARCH_STYLE_ID, searchCss, bar.shadowRoot);
        }
        repaintRemainingPurple(doc);
        repaintNamedControls(doc);
        repaintKnowledgeBaseArticleOption(doc);
        repaintHomeIcon(doc);
        if (looksLikeFeedDocument(doc)) {
            installStyle(doc, FEED_STYLE_ID, feedCss);
        }
    }

    // Classify the site's colors after component rules apply. Never recolor media,
    // semantic badges or editor contents based on the colors of their parents.
    const protectedContent = "svg, canvas, video, img, picture, [contenteditable], [role=img], .badge, .status, .label, .k-chart, .tdx-chart";

    function neutralLight(value) {
        const rgb = parseRgb(value);
        if (!rgb || /rgba.*,[ ]*0(?:\.[0-6]\d*)?\)$/.test(value)) return false;
        const { r, g, b } = rgb;
        const min = Math.min(r, g, b);
        return min >= 190 && Math.max(r, g, b) - min <= 34;
    }

    function darkInk(value) {
        const rgb = parseRgb(value);
        return rgb && Math.max(rgb.r, rgb.g, rgb.b) < 115 && !value.startsWith("rgba");
    }

    function adaptSurfaces(doc, roots, protectedTrees) {
        const view = doc.defaultView;
        if (!view || !doc.body) return;
        const elements = new Set();
        for (const root of roots) {
            if (!root.isConnected || !doc.body.contains(root)) continue;
            elements.add(root);
            for (const child of root.querySelectorAll("*")) elements.add(child);
        }

        // Reset stale classifications before measuring recycled rows and controls.
        // Keep all writes outside the computed-style pass to avoid layout thrashing.
        for (const el of elements) el.removeAttribute("data-tdx-tone");
        const changes = new Map();
        for (const el of elements) {
            protectedTrees.delete(el);
            if (protectedTrees.has(el.parentElement) || el.closest(protectedContent)) {
                protectedTrees.add(el);
                continue;
            }
            const style = view.getComputedStyle(el);
            const bg = style.backgroundColor;
            const transparent = bg === "transparent" || bg === "rgba(0, 0, 0, 0)";
            const light = !transparent && neutralLight(bg);
            const rgb = transparent ? null : parseRgb(bg);
            // Keep text on saturated or image backgrounds paired with its original surface.
            if (style.backgroundImage !== "none" ||
                (!transparent && !light && (!rgb || Math.max(rgb.r, rgb.g, rgb.b) > 120))) {
                protectedTrees.add(el);
                continue;
            }
            const tones = [];
            if (light) {
                tones.push(el.matches("button, .btn, [role=button], [role=toolbar], nav, .active, [aria-selected=true]") ? "control" : "surface");
            }
            if (darkInk(style.webkitTextFillColor || style.color)) {
                tones.push(el.matches("h1,h2,h3,[role=heading]") ? "heading" : "text");
            }
            if (["Top", "Right", "Bottom", "Left"].some(side =>
                style["border" + side + "Width"] !== "0px" && neutralLight(style["border" + side + "Color"]))) {
                tones.push("border");
            }
            if (tones.length) changes.set(el, tones.join(" "));
        }
        for (const [el, tones] of changes) el.setAttribute("data-tdx-tone", tones);
    }

    function observeDocument(doc) {
        if (!doc?.body || !looksLikeTdxDocument(doc) || doc.documentElement.dataset.tdxThemeObserved) return;
        doc.documentElement.dataset.tdxThemeObserved = "true";
        const session = new AbortController();
        sessions.set(doc, session);
        const pending = new Set();
        const protectedTrees = new WeakSet();
        let scheduled = false;
        let structureChanged = false;
        function enqueue(root) {
            pending.add(root);
            if (scheduled) return;
            scheduled = true;
            doc.defaultView.setTimeout(() => {
                if (session.signal.aborted) return;
                scheduled = false;
                if (structureChanged) {
                    structureChanged = false;
                    applyStyles(doc);
                }
                const roots = [...pending].filter(el => {
                    for (let p = el.parentElement; p; p = p.parentElement) {
                        if (pending.has(p)) return false;
                    }
                    return true;
                });
                pending.clear();
                adaptSurfaces(doc, roots, protectedTrees);
            });
        }
        const observer = new MutationObserver(records => {
            for (const record of records) {
                if (record.target.closest?.("style, head")) {
                    enqueue(doc.body);
                } else if (record.type === "attributes") {
                    if (record.attributeName !== "style" || record.oldValue !== record.target.getAttribute("style")) {
                        enqueue(record.target);
                    }
                } else {
                    for (const node of record.addedNodes) {
                        if (node.nodeType === 1) {
                            structureChanged = true;
                            enqueue(node);
                        } else if (node.nodeType === 3) enqueue(record.target);
                    }
                }
            }
        });
        adaptSurfaces(doc, [doc.body], protectedTrees);
        observer.observe(doc.documentElement, {
            childList: true, subtree: true, attributeOldValue: true,
            attributeFilter: ["class", "style", "aria-selected", "aria-expanded", "hidden"]
        });
        session.signal.addEventListener("abort", () => observer.disconnect());
        doc.addEventListener("load", event => {
            if (event.target.matches?.("link[rel=stylesheet]")) enqueue(doc.body);
            if (event.target.matches?.("iframe")) tick();
        }, { capture: true, signal: session.signal });
    }

    function restoreDocument(doc) {
        const session = sessions.get(doc);
        if (!session) return;
        session.abort();
        sessions.delete(doc);
        delete doc.documentElement.dataset.tdxThemeObserved;
        doc.getElementById(PAGE_STYLE_ID)?.remove();
        doc.getElementById(FEED_STYLE_ID)?.remove();
        for (const bar of doc.querySelectorAll(searchBars)) {
            bar.shadowRoot?.getElementById(SEARCH_STYLE_ID)?.remove();
        }
        for (const el of doc.querySelectorAll("[data-tdx-tone]")) el.removeAttribute("data-tdx-tone");
        for (const el of doc.querySelectorAll("[data-tdx-painted]")) restorePaint(el);
    }

    let enabled = false;
    function tick() {
        if (!enabled) return;
        eachReachableDocument(doc => {
            applyStyles(doc);
            observeDocument(doc);
        });
    }

    function setPaused(paused) {
        enabled = paused !== true;
        if (enabled) tick();
        else eachReachableDocument(restoreDocument);
    }

    window.addEventListener("load", tick);
    window.addEventListener("focus", tick, { passive: true });
    let revision = 0;
    async function readSetting() {
        const request = ++revision;
        const settings = await browser.storage.local.get("paused");
        if (request === revision) setPaused(settings.paused);
    }
    browser.storage.onChanged.addListener((changes, area) => {
        if (area !== "local" || !changes.paused) return;
        revision++;
        setPaused(changes.paused.newValue);
    });
    window.addEventListener("pageshow", event => {
        if (event.persisted) readSetting();
    });
    readSetting();
})();
