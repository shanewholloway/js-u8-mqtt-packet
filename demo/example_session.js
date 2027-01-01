import { mqtt_pkt_ctx, mqtt_opts_v5 } from 'u8-mqtt-packet'

const codec = mqtt_pkt_ctx(5, mqtt_opts_v5)
const u8_pkt = codec.encode_pkt('connect', {
  keep_alive: 60,
  flags: { clean_start: true },
  client_id: 'readme',
})

const packet = codec.decode_pkt(u8_pkt)
console.log(packet.type, packet.mqtt_level, packet.client_id) // connect 5 readme
