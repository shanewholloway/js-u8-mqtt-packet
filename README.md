# u8-mqtt-packet

MQTT packet encoder and decoder using Uint8Array in ES Modules (ESM).
Zero dependencies. [Tree-shaking friendly](https://rollupjs.org/guide/en/).
Suited for use in modern ES6 environments: the Browser, [NodeJS](https://nodejs.org/en/), and [Deno](https://deno.land/).

Consider [u8-mqtt][] for QOS-0 and QOS-1 MQTT client communications.

 [u8-mqtt]: https://github.com/shanewholloway/js-u8-mqtt


## Docs

- [API docs](./docs/api.md)
- [Bare-bones Client docs](./docs/client.md) -- `import 'esm/client/web.min.js'` for 14 KB 
- See [u8-mqtt][] for a more friendly MQTT client using this library. (for 16 KB)



Targeting [MQTT-3.1.1 (v4)][spec-3.1.1] and [MQTT-5.0.0 (v5)][spec-5.0.0] compatibility.

 [spec-5.0.0]: https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html
 [spec-3.1.1]: http://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html


## Use

Create a codec with `mqtt_pkt_ctx` and use its methods to encode a CONNECT packet
as a `Uint8Array` and decode it back into a packet object.

```javascript
import { mqtt_pkt_ctx, mqtt_opts_v5 } from 'u8-mqtt-packet'

const codec = mqtt_pkt_ctx(5, mqtt_opts_v5)
const u8_pkt = codec.encode_pkt('connect', {
  keep_alive: 60,
  flags: { clean_start: true },
  client_id: 'readme',
})

const packet = codec.decode_pkt(u8_pkt)
console.log(packet.type, packet.mqtt_level, packet.client_id) // connect 5 readme
```

For MQTT 3.1.1, use `mqtt_pkt_ctx(4, mqtt_opts_v5)` instead. The default bundle
supports both protocol levels. See the [runnable example](./demo/example_session.js).

### UTF-8 support

The codec uses the global `TextEncoder` and `TextDecoder` for UTF-8 strings.
If your runtime lacks these APIs, install a polyfill before encoding or decoding.
For example, when bundling for a k6 environment without these globals, include
[`text-encoding`](https://www.npmjs.com/package/text-encoding) in your bundle:

```javascript
import { TextEncoder, TextDecoder } from 'text-encoding'

if (typeof globalThis.TextEncoder === 'undefined') globalThis.TextEncoder = TextEncoder
if (typeof globalThis.TextDecoder === 'undefined') globalThis.TextDecoder = TextDecoder
```


## Module size

| module                                    |   brotli | minified |
|:------------------------------------------|---------:|---------:|
| `u8-mqtt-packet/esm/codec_v4_lean.min.js` |   1700 B |   4886 B |
| `u8-mqtt-packet/esm/codec_v5_lean.min.js` |   2388 B |   7010 B |
| `u8-mqtt-packet/esm/index.min.js`         |   4144 B |  14053 B |

[automated sizing report](./docs/compressed.md)


#### MQTT Client sizes

| minifeid | (x)  | Project        | Measurement |
|---------:|-----:|----------------|-------------|
|  187.0KB |  12x | [MQTT.js][]    | `curl -sL https://cdn.jsdelivr.net/npm/mqtt@4.0.1/dist/mqtt.min.js \| wc -c`
|   32.3KB |   2x | [paho][]       | `curl -sL https://cdn.jsdelivr.net/npm/paho-mqtt@1.1.0/paho-mqtt.min.js \| wc -c`
|   19.9KB | 1.3x | [u8-mqtt][] v5 | `cat ./u8-mqtt/esm/web/v5.min.js \| wc -c`
|   15.5KB |   1x | [u8-mqtt][] v4 | `cat ./u8-mqtt/esm/web/v4.min.js \| wc -c`

 [MQTT.js]: https://github.com/mqttjs/MQTT.js/
 [paho]: https://github.com/eclipse/paho.mqtt.javascript/
 [u8-mqtt]: https://github.com/shanewholloway/js-u8-mqtt/



## Prior Art

The `u8-mqtt-packet` project was inspired by [mqtt-packet](https://github.com/mqttjs/mqtt-packet) written for NodeJS. The codecs of that project are written with a NodeJS ecosystem in mind: Buffer, EventEmitter, Streams.


## License

[BSD-2-Clause](LICENSE)

