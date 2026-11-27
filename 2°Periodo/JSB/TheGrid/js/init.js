const init = [

    // KERNEL BOOT
    "[    0.000000] Linux version 6.8.0-grid (root@thegrid)",
    "[    0.000001] Command line: BOOT_IMAGE=/vmlinuz root=/dev/sda1",
    "[    0.000014] BIOS-provided physical RAM map:",
    "[    0.000021] BIOS: Detected system firmware.",
    "[    0.000038] ACPI: Initializing system configuration.",
    "[    0.000052] ACPI: Interpreter enabled.",
    "[    0.000079] CPU: Initializing processor architecture...",
    "[    0.000103] CPU: x86_64 architecture detected.",
    "[    0.000128] CPU: 8 logical processors available.",
    "[    0.000154] CPU: Processor initialization complete.",
    "[    0.000189] Kernel: Early memory allocator initialized.",
    "[    0.000213] Kernel: Core subsystems loaded.",

    // MEMORY
    "[    0.001024] Memory: Detecting installed RAM...",
    "[    0.001283] Memory: 16384 MB detected.",
    "[    0.001492] Memory: Running integrity test...",
    "[    0.002104] Memory: Address mapping verified.",
    "[    0.002481] Memory: No corrupted blocks detected.",
    "[    0.002738] Memory: Initialization complete [ OK ]",

    // HARDWARE
    "[    0.003104] PCI: Scanning hardware devices...",
    "[    0.003291] PCI: Display controller detected.",
    "[    0.003482] PCI: Audio controller detected.",
    "[    0.003671] PCI: Storage controller detected.",
    "[    0.003894] USB: Initializing USB subsystem...",
    "[    0.004102] USB: No critical errors detected.",
    "[    0.004381] GPU: Loading graphics driver...",
    "[    0.004729] GPU: Driver loaded successfully [ OK ]",
    "[    0.005014] AUDIO: Initializing audio subsystem...",
    "[    0.005392] AUDIO: Output device ready [ OK ]",

    // STORAGE
    "[    0.006102] STORAGE: Scanning available devices...",
    "[    0.006481] STORAGE: /dev/sda detected.",
    "[    0.006792] STORAGE: Partition table verified.",
    "[    0.007104] STORAGE: Checking file system integrity...",
    "[    0.007829] STORAGE: File system check complete [ OK ]",
    "[    0.008104] STORAGE: Mounting root file system...",
    "[    0.008492] STORAGE: Root file system mounted [ OK ]",

    // KERNEL MODULES
    "[    0.009104] MODULES: Loading essential kernel modules...",
    "[    0.009382] MODULES: filesystem module loaded.",
    "[    0.009621] MODULES: network module loaded.",
    "[    0.009892] MODULES: graphics module loaded.",
    "[    0.010183] MODULES: audio module loaded.",
    "[    0.010492] MODULES: All essential modules loaded [ OK ]",

    // NETWORK
    "[    0.011104] NETWORK: Initializing network interfaces...",
    "[    0.011482] NETWORK: Checking network adapters...",
    "[    0.011829] NETWORK: No external connection detected.",
    "[    0.012104] NETWORK: Local interface initialized [ OK ]",

    // SECURITY
    "[    0.013104] SECURITY: Loading security framework...",
    "[    0.013482] SECURITY: Initializing authentication service...",
    "[    0.013829] SECURITY: Checking system permissions...",
    "[    0.014104] SECURITY: Verifying system integrity...",
    "[    0.014829] SECURITY: Integrity verification passed [ OK ]",
    "[    0.015104] SECURITY: Access control initialized [ OK ]",

    // SYSTEM SERVICES
    "[    0.016104] INIT: Starting system initialization process...",
    "[    0.016482] INIT: Loading system configuration...",
    "[    0.016829] INIT: Starting background services...",
    "[    0.017104] SERVICE: System logger started [ OK ]",
    "[    0.017482] SERVICE: Device manager started [ OK ]",
    "[    0.017829] SERVICE: Audio manager started [ OK ]",
    "[    0.018104] SERVICE: Input manager started [ OK ]",
    "[    0.018482] SERVICE: Display manager started [ OK ]",
    "[    0.018829] INIT: Background services initialized [ OK ]",

    // GRAPHICAL INTERFACE
    "[    0.019104] DISPLAY: Initializing graphical environment...",
    "[    0.019482] DISPLAY: Loading interface components...",
    "[    0.019829] DISPLAY: Loading system fonts...",
    "[    0.020104] DISPLAY: Loading graphical resources...",
    "[    0.020482] DISPLAY: Rendering engine initialized [ OK ]",
    "[    0.020829] DISPLAY: Graphical environment ready [ OK ]",

    // FINAL CHECK
    "[    0.021104] SYSTEM: Running final diagnostic...",
    "[    0.021482] SYSTEM: Checking active processes...",
    "[    0.021829] SYSTEM: Checking resource allocation...",
    "[    0.022104] SYSTEM: All critical components operational.",
    "[    0.022482] SYSTEM: Initialization completed.",
    "[    0.022829] SYSTEM: Waiting for user authentication...",
    "[    0.023104] ",
    "[    0.023482] THE GRID OPERATING SYSTEM",
    "[    0.023829] Version 1.0.0",
    "[    0.024104] Welcome."
];

export default init;