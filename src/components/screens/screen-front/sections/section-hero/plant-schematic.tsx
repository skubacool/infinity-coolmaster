import { Locale } from '../../../../../models/_commons/localized';

const TEXT = {
  en: {
    alt: 'Diagram of the service boundary. Infinity CoolMaster funds, owns and runs the cooling tower, chiller, pumps, controls and meters. Metered chilled water flows to your building and returns.',
    ours: 'We fund, own and run',
    yours: 'Your building',
    tower: 'Cooling tower',
    chiller: 'High-efficiency chiller',
    water: 'Chilled water',
    meter: 'Meter',
    controls: 'Plant controls (CPMS)',
  },
  th: {
    alt: 'แผนภาพขอบเขตบริการ Infinity CoolMaster ลงทุน เป็นเจ้าของ และดูแลหอผึ่งเย็น ชิลเลอร์ ปั๊ม ระบบควบคุม และมิเตอร์ น้ำเย็นที่ผ่านมิเตอร์ไหลเข้าสู่อาคารของคุณแล้วไหลกลับ',
    ours: 'เราลงทุน เป็นเจ้าของ และดูแล',
    yours: 'อาคารของคุณ',
    tower: 'หอผึ่งเย็น',
    chiller: 'ชิลเลอร์ประสิทธิภาพสูง',
    water: 'น้ำเย็น',
    meter: 'มิเตอร์',
    controls: 'ระบบควบคุม (CPMS)',
  },
};

const NAVY = '#0E2438';
const BLUE = '#0275B3';
const GREEN = '#047F5C';

const Pump = (props: { x: number; y: number }) => (
  <g transform={`translate(${props.x} ${props.y})`}>
    <circle r="12" fill="#fff" stroke={NAVY} strokeWidth="2" />
    <path d="M-4 -6 L7 0 L-4 6 Z" fill={NAVY} />
  </g>
);

const FLOORS = [96, 138, 180, 222, 264];

/** Who owns what: the plant on our side of the meter, the building on yours. */
const PlantSchematic = (props: { locale: Locale }) => {
  const t = TEXT[props.locale];

  return (
    <svg
      viewBox="0 0 480 400"
      role="img"
      aria-label={t.alt}
      className="block w-full h-auto"
      fontSize="15"
    >
      {/* Our side of the service boundary */}
      <rect x="1" y="1" width="321" height="398" rx="8" fill="#E9F3F0" />
      <path
        d="M322 1V399"
        stroke={GREEN}
        strokeWidth="2"
        strokeDasharray="6 5"
      />
      <text x="20" y="32" fontWeight="600" fill={GREEN}>
        {t.ours}
      </text>
      <text x="342" y="32" fontWeight="600" fill={NAVY}>
        {t.yours}
      </text>

      {/* Condenser-water loop between tower and chiller */}
      <g fill="none">
        <path d="M64 124V200M106 200V124" stroke="#7FBFA9" strokeWidth="6" />
        <path
          d="M64 124V200M106 200V124"
          stroke="#fff"
          strokeWidth="2"
          className="pipe-flow"
        />
      </g>
      <path
        d="M42 60H128L118 126H52Z"
        fill="#fff"
        stroke={NAVY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M62 60V52H108V60M50 80H120M53 98H117"
        fill="none"
        stroke={NAVY}
        strokeWidth="2"
      />
      <text x="142" y="98" fill={NAVY}>
        {t.tower}
      </text>
      <Pump x={106} y={162} />

      {/* Chilled-water loop to the building */}
      <g fill="none">
        <path d="M218 258H372V84" stroke="#6FB6DC" strokeWidth="6" />
        <path d="M388 84V286H218" stroke="#A9CFE4" strokeWidth="6" />
        <path
          d="M218 258H372V84M388 84V286H218"
          stroke="#fff"
          strokeWidth="2"
          className="pipe-flow"
        />
      </g>
      <text x="142" y="186" fill={NAVY}>
        {t.chiller}
      </text>
      <g fill="#fff" stroke={NAVY} strokeWidth="2">
        <rect x="40" y="198" width="180" height="36" rx="18" />
        <rect x="40" y="248" width="180" height="48" rx="22" />
        <path
          d="M84 234V248M176 234V248M62 216H198M62 264H198M62 280H198"
          fill="none"
        />
      </g>
      <Pump x={256} y={258} />
      <text x="230" y="232" fill={BLUE} fontSize="14">
        {t.water}
      </text>

      {/* Meter on the boundary */}
      <circle
        cx="322"
        cy="258"
        r="16"
        fill="#fff"
        stroke={GREEN}
        strokeWidth="2.5"
      />
      <path
        d="M313 263A10 10 0 0 1 331 263M322 263L327 253"
        fill="none"
        stroke={GREEN}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="314"
        y="314"
        textAnchor="end"
        fill={GREEN}
        fontWeight="600"
        fontSize="14"
      >
        {t.meter}
      </text>

      {/* Your building */}
      <path
        d="M350 330V56H466V330Z"
        fill="none"
        stroke={NAVY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {FLOORS.map((y) => (
        <g key={y}>
          <path d={`M372 ${y}H452`} stroke="#6FB6DC" strokeWidth="3" />
          <path
            d={`M402 ${y + 14}h14v14h-14zM428 ${y + 14}h14v14h-14z`}
            fill="#D5E6EE"
          />
        </g>
      ))}
      <path d="M336 330H480" stroke={NAVY} strokeWidth="2" />

      {/* Controls and their signals */}
      <path
        d="M130 344V298M256 344V272M302 360H322V276"
        fill="none"
        stroke={NAVY}
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <rect
        x="40"
        y="342"
        width="262"
        height="38"
        rx="5"
        fill="#fff"
        stroke={NAVY}
        strokeWidth="2"
      />
      <text x="171" y="366" textAnchor="middle" fill={NAVY}>
        {t.controls}
      </text>
    </svg>
  );
};

export default PlantSchematic;
