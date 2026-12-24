import AppKit

let width = 1200
let height = 630
let outputPath = CommandLine.arguments.dropFirst().first ?? "public/og-image.png"

guard
  let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: width,
    pixelsHigh: height,
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: 0,
    bitsPerPixel: 0
  )
else {
  fatalError("Could not create bitmap")
}

NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

let background = NSColor(srgbRed: 0.988, green: 0.984, blue: 0.973, alpha: 1)
let ink = NSColor(srgbRed: 0.125, green: 0.133, blue: 0.122, alpha: 1)
let muted = NSColor(srgbRed: 0.376, green: 0.380, blue: 0.349, alpha: 1)
let accent = NSColor(srgbRed: 0.718, green: 0.278, blue: 0.141, alpha: 1)
let line = NSColor(srgbRed: 0.871, green: 0.871, blue: 0.847, alpha: 1)

background.setFill()
NSRect(x: 0, y: 0, width: width, height: height).fill()

// Accent circle and thin frame
accent.setFill()
NSBezierPath(ovalIn: NSRect(x: 920, y: 356, width: 190, height: 190)).fill()

line.setStroke()
let border = NSBezierPath(rect: NSRect(x: 48, y: 48, width: width - 96, height: height - 96))
border.lineWidth = 2
border.stroke()

// Brand mark
let brandFont = NSFont(name: "Helvetica Neue", size: 40) ?? NSFont.systemFont(ofSize: 40, weight: .bold)
let brandAttrs: [NSAttributedString.Key: Any] = [.font: brandFont, .foregroundColor: ink]
("rb" as NSString).draw(at: NSPoint(x: 82, y: 510), withAttributes: brandAttrs)
accent.setFill()
NSBezierPath(ovalIn: NSRect(x: 137, y: 514, width: 12, height: 12)).fill()

// Eyebrow
let mono = NSFont(name: "Menlo", size: 20) ?? NSFont.monospacedSystemFont(ofSize: 20, weight: .regular)
let eyebrowAttrs: [NSAttributedString.Key: Any] = [
  .font: mono,
  .foregroundColor: muted,
  .kern: 3.0,
]
("SENIOR SOFTWARE ENGINEER" as NSString).draw(at: NSPoint(x: 82, y: 440), withAttributes: eyebrowAttrs)

// Headline
let headlineFont = NSFont(name: "Helvetica Neue", size: 112) ?? NSFont.systemFont(ofSize: 112, weight: .bold)
let headlineAttrs: [NSAttributedString.Key: Any] = [
  .font: headlineFont,
  .foregroundColor: ink,
  .kern: -4.0,
]
("Ricardo" as NSString).draw(at: NSPoint(x: 76, y: 250), withAttributes: headlineAttrs)
("Bermúdez" as NSString).draw(at: NSPoint(x: 76, y: 136), withAttributes: headlineAttrs)

// Footer line and copy
let footerFont = NSFont(name: "Helvetica Neue", size: 24) ?? NSFont.systemFont(ofSize: 24, weight: .medium)
let footerAttrs: [NSAttributedString.Key: Any] = [.font: footerFont, .foregroundColor: muted]
("portafolio.ricardober.world" as NSString).draw(at: NSPoint(x: 82, y: 82), withAttributes: footerAttrs)

let rightAttrs: [NSAttributedString.Key: Any] = [
  .font: mono,
  .foregroundColor: ink,
]
("Applied AI · Frontend · Agentic workflows" as NSString).draw(
  at: NSPoint(x: 648, y: 84),
  withAttributes: rightAttrs
)

NSGraphicsContext.restoreGraphicsState()

guard let png = rep.representation(using: .png, properties: [:]) else {
  fatalError("Could not encode PNG")
}

let url = URL(fileURLWithPath: outputPath)
try png.write(to: url)
print("Wrote \(outputPath) (\(width)x\(height))")
