import * as React from "react";
import type { SVGProps } from "react";
const SvgEmptyTableIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1em"
        height="1em"
        fill="none"
        viewBox="0 0 74 64"
        {...props}
    >
        <path
            fill="#EAEEF9"
            d="M36.668 58.042c16.016 0 29-12.993 29-29.021S52.684 0 36.668 0s-29 12.993-29 29.02c0 16.029 12.984 29.022 29 29.022"
        />
        <g filter="url(#empty-table-icon_svg__a)">
            <path
                fill="url(#empty-table-icon_svg__b)"
                d="M63.121 11.909V45.85a2.28 2.28 0 0 1-2.267 2.269H12.482a2.28 2.28 0 0 1-2.267-2.27V11.91a2.28 2.28 0 0 1 2.267-2.27h48.372a2.28 2.28 0 0 1 2.267 2.27"
            />
        </g>
        <path
            fill="#fff"
            d="M10.454 12.537h52.47v35.29H12.31a1.857 1.857 0 0 1-1.857-1.858z"
        />
        <path
            stroke="#EBF0F9"
            strokeMiterlimit={10}
            strokeWidth={0.929}
            d="M16.49 16.251h16.423M16.49 19.4h16.423M16.49 22.55h9.224M16.49 25.901h16.423M32.913 29.14H16.491M32.913 32.291H23.69"
        />
        <defs>
            <linearGradient
                id="empty-table-icon_svg__b"
                x1={36.651}
                x2={36.651}
                y1={8.75}
                y2={48.534}
                gradientUnits="userSpaceOnUse"
            >
                <stop stopColor="#FDFEFF" />
                <stop offset={0.996} stopColor="#ECF0F5" />
            </linearGradient>
            <filter
                id="empty-table-icon_svg__a"
                width={73.337}
                height={58.91}
                x={0}
                y={4.532}
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
            >
                <feFlood floodOpacity={0} result="BackgroundImageFix" />
                <feColorMatrix
                    in="SourceAlpha"
                    result="hardAlpha"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                />
                <feOffset dy={5.108} />
                <feGaussianBlur stdDeviation={5.108} />
                <feColorMatrix values="0 0 0 0 0.397708 0 0 0 0 0.47749 0 0 0 0 0.575 0 0 0 0.27 0" />
                <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_577_13942" />
                <feBlend
                    in="SourceGraphic"
                    in2="effect1_dropShadow_577_13942"
                    result="shape"
                />
            </filter>
        </defs>
    </svg>
);
export default SvgEmptyTableIcon;
